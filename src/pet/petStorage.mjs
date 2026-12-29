import { STORE_KEY, readSave } from './petLogic.mjs';

export const DATABASE_NAME = 'eight-bit-pocket-pets';
const OBJECT_STORE = 'saves';
const BOOK_KEY = 'book';
const MIGRATED_KEY = 'eight-bit-pocket-pets-indexeddb-v1';
const SIGNAL_KEY = 'eight-bit-pocket-pets-update';
const emptyBook = () => ({ selected:null, pets:{} });
const encode = (book) => ({ version:1, ...book });
const decode = (value) => {
  try { return value == null ? null : readSave(typeof value === 'string' ? value : JSON.stringify(value)); }
  catch { return null; }
};

function openDatabase(factory) {
  return new Promise((resolve, reject) => {
    if (!factory) { reject(new Error('IndexedDB unavailable')); return; }
    let done = false;
    const request = factory.open(DATABASE_NAME, 1);
    request.onupgradeneeded = () => { if (!request.result.objectStoreNames.contains(OBJECT_STORE)) request.result.createObjectStore(OBJECT_STORE); };
    request.onerror = () => { if (!done) { done = true; reject(request.error); } };
    request.onblocked = () => { if (!done) { done = true; reject(new Error('IndexedDB blocked')); } };
    request.onsuccess = () => { if (done) request.result.close(); else { done = true; resolve(request.result); } };
  });
}

// A read/write transaction serializes the read and update across browser tabs.
function changeIndexed(db, change, legacy = null, migrate = false) {
  return new Promise((resolve, reject) => {
    let result, migrated = false, persisted = false, failure;
    const tx = db.transaction(OBJECT_STORE, 'readwrite');
    const store = tx.objectStore(OBJECT_STORE);
    const request = store.get(BOOK_KEY);
    request.onsuccess = () => {
      const existing = request.result;
      persisted = existing != null;
      const base = existing == null ? (legacy ?? emptyBook()) : decode(existing);
      if (!base) { failure = new Error('Unrecognized saved pet data'); tx.abort(); return; }
      try {
        result = change ? change(base) : base;
        if (change || (migrate && existing == null && legacy)) { store.put(encode(result), BOOK_KEY); migrated = !change; persisted = true; }
      } catch (error) { failure = error; tx.abort(); }
    };
    tx.oncomplete = () => resolve({ book:result, migrated, persisted });
    tx.onabort = () => reject(failure ?? tx.error ?? new Error('Pet save was aborted'));
    tx.onerror = () => { /* onabort reports the transaction failure */ };
  });
}
function readIndexed(db) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(OBJECT_STORE, 'readonly');
    const request = tx.objectStore(OBJECT_STORE).get(BOOK_KEY);
    request.onsuccess = () => {
      if (request.result == null) { resolve(null); return; }
      const book = decode(request.result);
      if (book) resolve(book); else reject(new Error('Unrecognized saved pet data'));
    };
    request.onerror = () => reject(request.error);
  });
}

// Existing localStorage saves remain untouched until and after a successful migration.
export async function openPetStore(options = {}) {
  let factory = null;
  try { factory = 'factory' in options ? options.factory : globalThis.indexedDB; } catch { /* IndexedDB access can be blocked. */ }
  const channelFactory = 'channelFactory' in options ? options.channelFactory : globalThis.BroadcastChannel;
  const eventTarget = 'eventTarget' in options ? options.eventTarget : globalThis.window;
  let storage = null;
  try { storage = 'storage' in options ? options.storage : globalThis.localStorage; } catch { /* Storage can be blocked. */ }
  let raw = null, marker = false, localAvailable = true;
  try { raw = storage?.getItem(STORE_KEY) ?? null; marker = storage?.getItem(MIGRATED_KEY) === '1'; if (!storage) localAvailable = false; }
  catch { localAvailable = false; }
  const legacy = raw ? decode(raw) : null;
  let db = null, book = emptyBook(), mode = 'memory', protectedSave = false;
  try {
    db = await openDatabase(factory);
    // Don't overwrite an unreadable older save with an empty database.
    if (raw && !legacy) {
      const existing = await readIndexed(db);
      if (!existing) { protectedSave = true; throw new Error('Unrecognized legacy save'); }
    }
    const loaded = await changeIndexed(db, null, legacy, true);
    book = loaded.book; mode = 'indexeddb';
    if (loaded.persisted && !marker) { try { storage?.setItem(MIGRATED_KEY, '1'); marker = !!storage; } catch { /* IndexedDB is still usable. */ } }
  } catch (error) {
    if (db) { db.close(); db = null; }
    if (error?.message === 'Unrecognized saved pet data' || error?.name === 'VersionError') protectedSave = true;
    // Once migrated, an old localStorage backup is stale and must not be used as live data.
    if (!protectedSave && !marker && localAvailable && (!raw || legacy)) { book = legacy ?? emptyBook(); mode = 'local'; }
  }
  let channel = null;
  try { if (channelFactory) channel = new channelFactory('eight-bit-pocket-pet-updates'); } catch { /* storage events are the fallback */ }
  const listeners = new Set();
  const notifyListeners = () => { for (const listener of listeners) listener(); };
  if (channel) channel.onmessage = notifyListeners;
  const onStorage = (event) => { if (event.key === SIGNAL_KEY || (mode === 'local' && event.key === STORE_KEY)) notifyListeners(); };
  eventTarget?.addEventListener('storage', onStorage);
  const announce = () => {
    try { if (channel) channel.postMessage('changed'); else if (mode === 'indexeddb') storage?.setItem(SIGNAL_KEY, `${Date.now()}-${Math.random()}`); } catch { /* No cross-tab signal in private mode. */ }
  };
  return {
    get mode() { return mode; },
    get initial() { return book; },
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    async read() {
      if (mode === 'indexeddb') { book = (await readIndexed(db)) ?? book; return book; }
      if (mode === 'local') { try { book = decode(storage.getItem(STORE_KEY)) ?? book; return book; } catch { return book; } }
      return book;
    },
    async update(change) {
      if (mode === 'indexeddb') {
        try {
          const result = await changeIndexed(db, change, book);
          book = result.book;
          if (!marker) { try { storage?.setItem(MIGRATED_KEY, '1'); marker = !!storage; } catch { /* IndexedDB remains the source of truth. */ } }
          announce(); return book;
        } catch { mode = 'memory'; }
      }
      if (mode === 'local') {
        try { const latest = decode(storage.getItem(STORE_KEY)) ?? book; const next = change(latest); storage.setItem(STORE_KEY, JSON.stringify(encode(next))); book = next; announce(); return book; }
        catch { mode = 'memory'; }
      }
      book = change(book); return book;
    },
    close() { listeners.clear(); if (channel) channel.close(); eventTarget?.removeEventListener('storage', onStorage); if (db) db.close(); },
  };
}
