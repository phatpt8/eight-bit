export const PETS = [
  { favoriteWeather:'Sunny', leastWeather:'Rainy', id:'dog', shelter:'Cozy doghouse', label:'Dog', food:'A bowl of kibble', habit:'Loves a game of fetch.', hungerHours:6, sleepHours:10, playHours:5, poopHours:0.35 },
  { favoriteWeather:'Sunny', leastWeather:'Snowy', id:'chicken', shelter:'Little coop', label:'Chicken', food:'A little grain', habit:'Likes to scratch and peck.', hungerHours:5, sleepHours:9, playHours:7, poopHours:0.25 },
  { favoriteWeather:'Sunny', leastWeather:'Rainy', id:'cat', shelter:'Soft cat nook', label:'Cat', food:'A bowl of cat food', habit:'Loves a cozy nap and a toy.', hungerHours:7, sleepHours:8, playHours:6, poopHours:0.45 },
  { favoriteWeather:'Cloudy', leastWeather:'Hot', id:'owl', shelter:'Hollow tree', label:'Owl', food:'An owl-friendly meal', habit:'Feels most awake at night.', hungerHours:8, sleepHours:9, playHours:7, poopHours:0.45 },
  { favoriteWeather:'Windy', leastWeather:'Hot', id:'rabbit', shelter:'Grassy burrow', label:'Rabbit', food:'A bundle of hay', habit:'Loves gentle hops and hay.', hungerHours:5, sleepHours:10, playHours:6, poopHours:0.25 },
  { favoriteWeather:'Cloudy', leastWeather:'Snowy', id:'mouse', shelter:'Tiny hideaway', label:'Mouse', food:'A tiny seed mix', habit:'Loves exploring little corners.', hungerHours:4, sleepHours:8, playHours:4, poopHours:0.25 },
  { favoriteWeather:'Sunny', leastWeather:'Snowy', id:'dolphin', shelter:'Reef cave', label:'Dolphin', food:'A little fish', habit:'Loves swimming and riding the waves.', hungerHours:5, sleepHours:9, playHours:4, poopHours:0.5 },
  { favoriteWeather:'Windy', leastWeather:'Hot', id:'horse', shelter:'Cozy stable', label:'Horse', food:'A bundle of hay', habit:'Loves a friendly trot.', hungerHours:6, sleepHours:11, playHours:6, poopHours:0.35 },
];
export const STORE_KEY = 'eight-bit-pocket-pets-v1';
const HOUR = 3600000;
const DAY = 24 * HOUR;
export const MESS_LIMIT = 45 * 60000;
const WEEK = 7 * DAY;
const SEASON_WEATHER = [
  { name:'Spring', conditions:['Sunny','Rainy'] }, { name:'Summer', conditions:['Sunny','Hot'] },
  { name:'Autumn', conditions:['Windy','Rainy'] }, { name:'Winter', conditions:['Snowy','Cloudy'] },
];
// A shared seven-day game season and six-hour weather cycle work offline and across tabs.
export function weatherAt(timestamp) {
  const season = SEASON_WEATHER[((Math.floor(timestamp / WEEK) % 4) + 4) % 4];
  return { season:season.name, weather:season.conditions[((Math.floor(timestamp / (6 * HOUR)) % 2) + 2) % 2] };
}

export const CHALLENGES = { gentle:{ rate:0.65, interval:4 * HOUR }, steady:{ rate:1, interval:2 * HOUR }, lively:{ rate:1.55, interval:30 * 60000 } };
const validChallenge = (value) => Object.hasOwn(CHALLENGES, value) ? value : 'steady';
export const lifeStage = (pet, now = Date.now()) => { const age = Math.max(0, now - (pet.bornAt ?? pet.last)); return age >= 10 * DAY ? 'old' : age >= 3 * DAY ? 'grown' : 'young'; };
export const ROAM_PERIODS = { young:13000, grown:19000, old:27000 };
const ROAM_PATH = [[0,0],[.08,0],[.25,-15],[.35,-15],[.58,15],[.68,15],[.88,-6],[1,0]];
// The scene animation follows this same time-based path, even after a reload.
export function roamOffset(timestamp, stage, seed = 0) {
  const period = ROAM_PERIODS[stage] ?? ROAM_PERIODS.grown;
  const phase = ((timestamp + (seed >>> 0)) % period) / period;
  for (let i = 1; i < ROAM_PATH.length; i++) {
    const [end, to] = ROAM_PATH[i], [start, from] = ROAM_PATH[i-1];
    if (phase <= end) return from + (to - from) * (phase - start) / (end - start);
  }
  return 0;
}
const positionsFor = (pet) => Array.from({ length:Math.max(0, Math.min(3, Math.floor(pet.poop || 0))) }, (_, i) => {
  const position = pet.poopSpots?.[i];
  return Number.isFinite(position) ? Math.max(5, Math.min(95, position)) : 58 + i * 6;
});
function leaveMess(pet, species, timestamp) {
  if (pet.poop >= 3) return;
  const active = !pet.sick && !resting(pet, species, timestamp);
  const offset = pet.sheltered ? 15 : active ? roamOffset(timestamp, lifeStage(pet, timestamp), pet.eventSeed) : 0;
  if (pet.poop === 0) pet.messSince = timestamp;
  pet.poopSpots.push(50 + offset);
  pet.poop++;
}

// A stable per-pet draw makes random-looking events consistent across tabs and reloads.
const randomUnit = (seed, slot) => { let x = (seed ^ Math.imul(slot, 0x9e3779b1)) >>> 0; x = Math.imul(x ^ (x >>> 16), 0x85ebca6b); x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
const eventAt = (seed, slot) => { const hash = Math.imul((seed ^ slot) >>> 0, 2654435761) >>> 0; return hash % 5 === 0 ? null : ['snack','mess','bored','happy'][(hash >>> 4) % 4]; };
const applySurprise = (pet, species, kind, timestamp) => {
  if (kind === 'snack') pet.food = limit(pet.food - 12);
  if (kind === 'mess') leaveMess(pet, species, timestamp);
  if (kind === 'bored') pet.joy = limit(pet.joy - 15);
  if (kind === 'happy') pet.joy = limit(pet.joy + 12);
  pet.lastSurprise = { kind, at:timestamp };
};
const limit = (n) => Math.max(0, Math.min(100, n));
export const isNight = (timestamp) => { const hour = new Date(timestamp).getHours(); return hour >= 20 || hour < 7; };
export const resting = (pet, species, now) => now >= (pet.wakeUntil || 0) && (pet.energy < 24 || (species.id === 'owl' ? !isNight(now) : isNight(now)));
export function newPet(now = Date.now(), challenge = 'steady', seed = Math.floor(now / 1000)) { return { challenge:validChallenge(challenge), bornAt:now, eventSeed:seed >>> 0, lastSurprise:null, food:80, water:80, energy:80, joy:80, poop:0, poopSpots:[], messSince:null, sheltered:false, sick:false, sickReason:null, poopCarry:0.85, wakeUntil:0, recoveryUntil:0, lastActions:{}, last:now }; }
export function advance(pet, species, now = Date.now()) {
  const end = Math.max(pet.last, now); let cursor = Math.max(pet.last, end - 4 * HOUR); const next = { ...pet, poopSpots:positionsFor(pet), messSince:pet.poop > 0 ? (Number.isFinite(pet.messSince) ? pet.messSince : pet.last) : null };
  // Surprises are derived from time slots, so renders and reloads cannot reroll them.
  const challenge = CHALLENGES[validChallenge(next.challenge)];
  const seed = Number.isFinite(next.eventSeed) ? next.eventSeed : Math.floor(next.last / 1000);
  // At most four hours of needs and surprises while away; age still follows the calendar.
  while (cursor < end) {
    const boundary = (Math.floor(cursor / challenge.interval) + 1) * challenge.interval;
    const poopBoundary = (Math.floor(cursor / (5 * 60000)) + 1) * (5 * 60000);
    const step = Math.min(5 * 60000, end - cursor, boundary - cursor, poopBoundary - cursor); const hours = step / HOUR;
    const sleeping = resting(next, species, cursor);
    const stage = lifeStage(next, cursor);
    const appetite = stage === 'young' ? 1.15 : 1;
    const energyUse = stage === 'old' ? 1.2 : 1;
    next.food = limit(next.food - 100 * hours * challenge.rate * appetite / species.hungerHours);
    next.water = limit((next.water ?? next.food) - 100 * hours * challenge.rate * appetite / (species.hungerHours * 0.8));
    next.joy = limit(next.joy - 100 * hours * challenge.rate / species.playHours * (sleeping ? 0.3 : 1));
    next.energy = limit(next.energy + (sleeping ? 22 : -100 * challenge.rate * energyUse / species.sleepHours) * hours);
    // Independent five-minute draws approximate each animal's usual mess rhythm.
    // The slot and seed are stable, so splitting a save into checkpoints does not reroll.
    if (cursor + step === poopBoundary) {
      const chance = 1 - Math.exp(-(5 / 60) * challenge.rate / species.poopHours);
      if (randomUnit(seed ^ 0x706f6f70, poopBoundary / (5 * 60000)) < chance) leaveMess(next, species, poopBoundary);
    }
    const stepEnd = cursor + step;
    if (!next.sick && stepEnd >= (next.recoveryUntil || 0)) {
      let reason = null;
      if (next.poop > 0 && stepEnd - next.messSince >= MESS_LIMIT) reason = 'mess';
      else if (next.food < 18) reason = 'hunger';
      else if (stepEnd === poopBoundary && weatherAt(stepEnd - 1).weather === species.leastWeather && randomUnit(seed ^ 0x77656174, stepEnd / (5 * 60000)) < .012 * challenge.rate * (next.sheltered ? .2 : 1)) reason = 'weather';
      if (reason) { next.sick = true; next.sickReason = reason; }
    }
    cursor += step;
    if (cursor === boundary) { const kind = eventAt(seed, boundary / challenge.interval); if (kind) applySurprise(next, species, kind, boundary); }
  }
  next.last = end; return next;
}
// Save a checkpoint only when useful; intermediate display updates are derived from time.
export function checkpoint(book, now = Date.now()) {
  const species = PETS.find((item) => item.id === book.selected);
  if (!species || !book.pets[species.id]) return book;
  return { ...book, pets:{ ...book.pets, [species.id]:advance(book.pets[species.id], species, now) } };
}
export const nourishment = (pet) => Math.min(pet.food, pet.water ?? pet.food);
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
  if (action === 'clean') { next.poop = 0; next.poopSpots = []; next.messSince = null; }
  if (action === 'medicine') { next.sick = false; next.sickReason = null; next.recoveryUntil = now + HOUR; }
  if (({ snack:'feed', mess:'clean', bored:'play' })[next.lastSurprise?.kind] === action) next.lastSurprise = null;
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
      pets[species.id] = { challenge:validChallenge(p.challenge), bornAt:Number.isFinite(p.bornAt) ? Math.max(0, Math.min(now, p.bornAt)) : now, eventSeed:Number.isFinite(p.eventSeed) ? (p.eventSeed >>> 0) : (Math.floor(p.last / 1000) >>> 0), lastSurprise:['snack','mess','bored','happy'].includes(p.lastSurprise?.kind) && Number.isFinite(p.lastSurprise?.at) && p.lastSurprise.at <= now ? { kind:p.lastSurprise.kind, at:Math.max(0, p.lastSurprise.at) } : null, food:limit(p.food), water:limit(Number.isFinite(p.water) ? p.water : p.food), lastActions:Object.fromEntries(Object.keys(ACTION_COOLDOWN).filter((action) => Number.isFinite(p.lastActions?.[action])).map((action) => [action, Math.max(0, Math.min(now, p.lastActions[action]))])), energy:limit(p.energy), joy:limit(p.joy), poop:Math.max(0,Math.min(3,Math.floor(p.poop))), poopSpots:positionsFor(p), sheltered:p.sheltered === true, messSince:p.poop > 0 ? (Number.isFinite(p.messSince) ? Math.max(0, Math.min(now, p.messSince)) : Math.max(0, Math.min(now, p.last))) : null, sick:p.sick, sickReason:p.sick && ['weather','mess','hunger'].includes(p.sickReason) ? p.sickReason : null, poopCarry:Math.max(0,Math.min(1,p.poopCarry)), wakeUntil:Math.max(0,Math.min(now+10*60000,p.wakeUntil)), recoveryUntil:Number.isFinite(p.recoveryUntil) ? Math.max(0,Math.min(now+HOUR,p.recoveryUntil)) : 0, last:Math.max(0,Math.min(now,p.last)) };
    }
    return { selected:PETS.some((p) => p.id === value.selected) && pets[value.selected] ? value.selected : null, pets };
  } catch { return null; }
}
