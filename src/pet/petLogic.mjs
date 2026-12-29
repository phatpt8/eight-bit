export const PETS = [
  { id:'dog', label:'Dog', food:'A bowl of kibble', habit:'Loves a game of fetch.', hungerHours:6, sleepHours:10, playHours:5, poopHours:0.35 },
  { id:'chicken', label:'Chicken', food:'A little grain', habit:'Likes to scratch and peck.', hungerHours:5, sleepHours:9, playHours:7, poopHours:0.25 },
  { id:'cat', label:'Cat', food:'A bowl of cat food', habit:'Loves a cozy nap and a toy.', hungerHours:7, sleepHours:8, playHours:6, poopHours:0.45 },
  { id:'owl', label:'Owl', food:'An owl-friendly meal', habit:'Feels most awake at night.', hungerHours:8, sleepHours:9, playHours:7, poopHours:0.45 },
  { id:'rabbit', label:'Rabbit', food:'A bundle of hay', habit:'Loves gentle hops and hay.', hungerHours:5, sleepHours:10, playHours:6, poopHours:0.25 },
  { id:'mouse', label:'Mouse', food:'A tiny seed mix', habit:'Loves exploring little corners.', hungerHours:4, sleepHours:8, playHours:4, poopHours:0.25 },
  { id:'dolphin', label:'Dolphin', food:'A little fish', habit:'Loves swimming and riding the waves.', hungerHours:5, sleepHours:9, playHours:4, poopHours:0.5 },
  { id:'horse', label:'Horse', food:'A bundle of hay', habit:'Loves a friendly trot.', hungerHours:6, sleepHours:11, playHours:6, poopHours:0.35 },
];
export const STORE_KEY = 'eight-bit-pocket-pets-v1';
const HOUR = 3600000;
const limit = (n) => Math.max(0, Math.min(100, n));
export const isNight = (timestamp) => { const hour = new Date(timestamp).getHours(); return hour >= 20 || hour < 7; };
export const resting = (pet, species, now) => now >= (pet.wakeUntil || 0) && (pet.energy < 24 || (species.id === 'owl' ? !isNight(now) : isNight(now)));
export function newPet(now = Date.now()) { return { food:80, water:80, energy:80, joy:80, poop:0, sick:false, poopCarry:0.85, wakeUntil:0, recoveryUntil:0, lastActions:{}, last:now }; }
export function advance(pet, species, now = Date.now()) {
  const end = Math.max(pet.last, now); let cursor = Math.max(pet.last, end - 4 * HOUR); const next = { ...pet };
  // At most four hours of change while away; pets are never lost or harmed.
  while (cursor < end) {
    const step = Math.min(5 * 60000, end - cursor); const hours = step / HOUR;
    const sleeping = resting(next, species, cursor);
    next.food = limit(next.food - 100 * hours / species.hungerHours);
    next.water = limit((next.water ?? next.food) - 100 * hours / (species.hungerHours * 0.8));
    next.joy = limit(next.joy - 100 * hours / species.playHours * (sleeping ? 0.3 : 1));
    next.energy = limit(next.energy + (sleeping ? 22 : -100 / species.sleepHours) * hours);
    next.poopCarry += hours / species.poopHours;
    if (next.poopCarry >= 1) { const count = Math.floor(next.poopCarry); next.poop = Math.min(3, next.poop + count); next.poopCarry -= count; }
    if (cursor >= (next.recoveryUntil || 0) && (next.food < 18 || next.poop >= 3)) next.sick = true;
    cursor += step;
  }
  next.last = end; return next;
}
// Save a checkpoint only when useful; intermediate display updates are derived from time.
export function checkpoint(book, now = Date.now()) {
  const species = PETS.find((item) => item.id === book.selected);
  if (!species || !book.pets[species.id]) return book;
  return { ...book, pets:{ ...book.pets, [species.id]:advance(book.pets[species.id], species, now) } };
}
export const ACTION_COOLDOWN = { feed:30000, play:30000, clean:10000, medicine:10000 };
// Return a translation key, or null when the action is available.
export function careReason(pet, action, now = Date.now()) {
  if (!(action in ACTION_COOLDOWN)) return 'Not ready yet';
  if (now < (pet.lastActions?.[action] ?? 0) + ACTION_COOLDOWN[action]) return 'A little rest first';
  if (action === 'feed' && pet.food > 85 && (pet.water ?? pet.food) > 85) return 'Not hungry or thirsty';
  if (action === 'play' && pet.joy > 85) return 'Happy for now';
  if (action === 'clean' && pet.poop === 0) return 'Already clean';
  if (action === 'medicine' && !pet.sick) return 'Feeling well';
  return null;
}
export function petMood(pet, sleeping = false) {
  if (pet.sick) return 'sick';
  if (sleeping) return 'sleeping';
  if (pet.poop > 0) return 'dirty';
  if (pet.food <= 85) return 'hungry';
  if ((pet.water ?? pet.food) <= 85) return 'thirsty';
  if (pet.joy < 35) return 'sad';
  if (pet.joy <= 85) return 'bored';
  return 'happy';
}
export function care(pet, species, action, now = Date.now()) {
  const next = advance(pet, species, now);
  if (careReason(next, action, now)) return next;
  if (action === 'feed') { next.food = limit(next.food + 28); next.water = limit(next.water + 32); }
  if (action === 'play') { next.joy = limit(next.joy + 30); next.energy = limit(next.energy - 5); }
  if (action === 'clean') next.poop = 0;
  if (action === 'medicine') { next.sick = false; next.recoveryUntil = now + HOUR; }
  next.lastActions = { ...next.lastActions, [action]:now };
  // A brief wake-up lets children interact even when it is bedtime.
  if (action === 'feed' || action === 'play') next.wakeUntil = now + 10 * 60000;
  return next;
}
export function readSave(raw, now = Date.now()) {
  try {
    const value = JSON.parse(raw); if (value?.version !== 1 || typeof value.pets !== 'object' || value.pets === null) return null;
    const pets = {};
    for (const species of PETS) {
      const p = value.pets[species.id];
      if (!p || ![p.food,p.energy,p.joy,p.poop,p.poopCarry,p.last,p.wakeUntil].every(Number.isFinite) || typeof p.sick !== 'boolean') continue;
      pets[species.id] = { food:limit(p.food), water:limit(Number.isFinite(p.water) ? p.water : p.food), lastActions:Object.fromEntries(Object.keys(ACTION_COOLDOWN).filter((action) => Number.isFinite(p.lastActions?.[action])).map((action) => [action, Math.max(0, Math.min(now, p.lastActions[action]))])), energy:limit(p.energy), joy:limit(p.joy), poop:Math.max(0,Math.min(3,Math.floor(p.poop))), sick:p.sick, poopCarry:Math.max(0,Math.min(1,p.poopCarry)), wakeUntil:Math.max(0,Math.min(now+10*60000,p.wakeUntil)), recoveryUntil:Number.isFinite(p.recoveryUntil) ? Math.max(0,Math.min(now+HOUR,p.recoveryUntil)) : 0, last:Math.max(0,Math.min(now,p.last)) };
    }
    return { selected:PETS.some((p) => p.id === value.selected) && pets[value.selected] ? value.selected : null, pets };
  } catch { return null; }
}
