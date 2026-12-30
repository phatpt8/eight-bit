import test from 'node:test';
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import { openPetStore } from '../src/pet/petStorage.mjs';
import { PETS, STORE_KEY, care, newPet } from '../src/pet/petLogic.mjs';

class MemoryStorage {
  constructor(initial = {}) { this.values = new Map(Object.entries(initial)); }
  getItem(key) { return this.values.get(key) ?? null; }
  setItem(key, value) { this.values.set(key, String(value)); }
}
const opts = (factory, storage) => ({ factory, storage, channelFactory:null, eventTarget:null });
const time = new Date(2026, 5, 15, 12).getTime();
const dog = PETS.find((item) => item.id === 'dog');
const existing = { version:1, selected:'dog', pets:{dog:newPet(time)} };
const pickDog = (previous) => ({ ...previous, selected:'dog', pets:{...previous.pets, dog:newPet(time)} });

test('migrates a local save once and retains the original backup', async () => {
  const factory = new IDBFactory(), raw = JSON.stringify(existing), local = new MemoryStorage({[STORE_KEY]:raw});
  const first = await openPetStore(opts(factory, local));
  assert.equal(first.mode, 'indexeddb'); assert.equal(first.initial.selected, 'dog');
  await first.update((book) => ({...book, pets:{...book.pets, dog:care(book.pets.dog, dog, 'feed', time)}}));
  assert.equal(local.getItem(STORE_KEY), raw);
  first.close();
  const second = await openPetStore(opts(factory, local));
  assert.equal(second.initial.pets.dog.food, 100); second.close();
});
test('serializes simultaneous tab updates without losing either action', async () => {
  const factory = new IDBFactory(), local = new MemoryStorage();
  const a = await openPetStore(opts(factory, local)); const b = await openPetStore(opts(factory, local));
  await a.update(pickDog);
  await Promise.all([
    a.update((book) => ({...book, pets:{...book.pets, dog:care(book.pets.dog, dog, 'feed', time)}})),
    b.update((book) => ({...book, pets:{...book.pets, dog:care(book.pets.dog, dog, 'play', time)}})),
  ]);
  const result = await a.read();
  assert.equal(result.pets.dog.food, 100); assert.equal(result.pets.dog.joy, 100); assert.equal(result.pets.dog.energy, 75);
  a.close(); b.close();
});
test('falls back to local storage only before IndexedDB has been used', async () => {
  const local = new MemoryStorage({[STORE_KEY]:JSON.stringify(existing)});
  const fallback = await openPetStore(opts(null, local));
  assert.equal(fallback.mode, 'local'); assert.equal(fallback.initial.selected, 'dog');
  await fallback.update((book) => ({...book, pets:{...book.pets, dog:care(book.pets.dog, dog, 'feed', time)}}));
  assert.equal(JSON.parse(local.getItem(STORE_KEY)).pets.dog.food, 100); fallback.close();
  const factory = new IDBFactory(); const migrated = await openPetStore(opts(factory, local)); migrated.close();
  const unavailable = await openPetStore(opts(null, local));
  assert.equal(unavailable.mode, 'memory'); assert.equal(unavailable.initial.selected, null); unavailable.close();
});
test('never replaces an unreadable or newer legacy save', async () => {
  const raw = JSON.stringify({version:99,selected:'dragon',pets:{}}), local = new MemoryStorage({[STORE_KEY]:raw});
  const store = await openPetStore(opts(new IDBFactory(), local));
  assert.equal(store.mode, 'memory'); await store.update(pickDog);
  assert.equal(local.getItem(STORE_KEY), raw); store.close();
});
test('continues in memory when storage is blocked', async () => {
  const unavailable = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  const store = await openPetStore(opts(null, unavailable));
  assert.equal(store.mode, 'memory'); const result = await store.update(pickDog);
  assert.equal(result.selected, 'dog'); store.close();
});

test('mess locations survive IndexedDB reload and are cleared with care', async () => {
  const factory = new IDBFactory(), local = new MemoryStorage();
  const first = await openPetStore(opts(factory, local));
  await first.update(() => ({ selected:'dog', pets:{dog:{...newPet(time), poop:2, poopSpots:[38.5, 62.25]}} }));
  first.close();
  const reopened = await openPetStore(opts(factory, local));
  assert.deepEqual(reopened.initial.pets.dog.poopSpots, [38.5, 62.25]);
  await reopened.update((book) => ({...book, pets:{...book.pets, dog:care(book.pets.dog, dog, 'clean', time)}}));
  reopened.close();
  const cleaned = await openPetStore(opts(factory, local));
  assert.equal(cleaned.initial.pets.dog.poop, 0);
  assert.deepEqual(cleaned.initial.pets.dog.poopSpots, []);
  cleaned.close();
});

test('legacy mess age and sickness survive storage updates', async () => {
  const factory = new IDBFactory(), local = new MemoryStorage();
  const { advance, MESS_LIMIT } = await import('../src/pet/petLogic.mjs');
  const legacy = { ...newPet(time), poop:1, poopSpots:[40] };
  delete legacy.messSince; delete legacy.sickReason;
  const first = await openPetStore(opts(factory, local));
  await first.update(() => ({ selected:'dog', pets:{dog:legacy} }));
  first.close();
  const reopened = await openPetStore(opts(factory, local));
  assert.equal(reopened.initial.pets.dog.messSince, time);
  const sick = advance(reopened.initial.pets.dog, { ...dog, poopHours:1e12, leastWeather:'none' }, time + MESS_LIMIT);
  assert.equal(sick.sickReason, 'mess');
  await reopened.update((book) => ({...book, pets:{...book.pets, dog:sick}}));
  reopened.close();
  const again = await openPetStore(opts(factory, local));
  assert.equal(again.initial.pets.dog.sickReason, 'mess');
  assert.equal(again.initial.pets.dog.messSince, time);
  again.close();
});

test('each pet keeps its shelter choice across reloads and legacy saves default outside', async () => {
  const factory = new IDBFactory(), local = new MemoryStorage();
  const store = await openPetStore(opts(factory, local));
  const cat = { ...newPet(time), sheltered:false };
  const dogState = { ...newPet(time), sheltered:true };
  await store.update(() => ({selected:'dog', pets:{dog:dogState, cat}}));
  store.close();
  const reopened = await openPetStore(opts(factory, local));
  assert.equal(reopened.initial.pets.dog.sheltered, true);
  assert.equal(reopened.initial.pets.cat.sheltered, false);
  reopened.close();
  delete dogState.sheltered;
  const { readSave } = await import('../src/pet/petLogic.mjs');
  assert.equal(readSave(JSON.stringify({version:1,selected:'dog',pets:{dog:dogState}}), time).pets.dog.sheltered, false);
});
