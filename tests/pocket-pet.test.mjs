import test from 'node:test';
import assert from 'node:assert/strict';
import { PETS, advance, care, careReason, checkpoint, newPet, nourishment, petMood, readSave, resting } from '../src/pet/petLogic.mjs';
const dog = PETS.find((pet) => pet.id === 'dog');
const mouse = PETS.find((pet) => pet.id === 'mouse');
const owl = PETS.find((pet) => pet.id === 'owl');
const daytime = new Date(2026, 5, 15, 12).getTime();
const hour = 3600000;
test('animals have different care rhythms and recover through care actions', () => {
  const initial = newPet(daytime);
  const hungryDog = advance(initial, dog, daytime + hour);
  const hungryMouse = advance(initial, mouse, daytime + hour);
  assert.ok(hungryMouse.food < hungryDog.food);
  assert.ok(care(hungryDog, dog, 'feed', daytime + hour).food > hungryDog.food);
  assert.ok(care(hungryDog, dog, 'play', daytime + hour).joy > hungryDog.joy);
  assert.equal(care({ ...hungryDog, poop:2 }, dog, 'clean', daytime + hour).poop, 0);
  const cured = care({ ...hungryDog, sick:true, poop:3 }, dog, 'medicine', daytime + hour);
  assert.equal(cured.sick, false);
  assert.equal(advance(cured, dog, daytime + hour + 60000).sick, false);
});
test('mess appears unpredictably but consistently and can be cleaned and treated', () => {
  const start = newPet(daytime, 'steady', 123);
  const end = daytime + hour;
  const whole = advance(start, dog, end);
  let checkpointed = start;
  for (let time = daytime + 5 * 60000; time <= end; time += 5 * 60000) checkpointed = advance(checkpointed, dog, time);
  assert.equal(whole.poop, checkpointed.poop);
  const results = new Set(Array.from({ length:20 }, (_, seed) => advance(newPet(daytime, 'steady', seed), dog, end).poop));
  assert.ok(results.size > 1, 'different pets should not all make the same mess at the same time');
  const unwell = advance({ ...whole, poop:3, sick:false }, dog, end + 60000);
  assert.equal(unwell.sick, true);
  const cleaned = care(unwell, dog, 'clean', end + 60000);
  const treated = care(cleaned, dog, 'medicine', end + 60000);
  assert.equal(treated.poop, 0);
  assert.equal(treated.sick, false);
});
test('combined food and hydration reflects whichever need is lower', () => {
  assert.equal(nourishment({ food:70, water:30 }), 30);
  assert.equal(nourishment({ food:20, water:90 }), 20);
  assert.equal(nourishment({ food:55 }), 55);
});
test('sleep differs by animal and interactions gently wake a resting pet', () => {
  const pet = newPet(daytime);
  assert.equal(resting(pet, dog, daytime), false);
  assert.equal(resting(pet, owl, daytime), true);
  assert.equal(resting(care(pet, owl, 'play', daytime), owl, daytime), false);
});
test('long absences are capped and saved records are validated', () => {
  const pet = newPet(daytime);
  assert.deepEqual(advance(pet, dog, daytime + 24*hour).food, advance({ ...pet, last:daytime + 20*hour }, dog, daytime + 24*hour).food);
  assert.equal(readSave('not json'), null);
  assert.equal(readSave(JSON.stringify({version:2,pets:{}})), null);
  const result = readSave(JSON.stringify({version:1,selected:'dog',pets:{dog:pet}}), daytime);
  assert.equal(result.selected, 'dog');
  assert.equal(result.pets.dog.food, 80);
});

test('checkpoints advance only the selected pet and keep the others intact', () => {
  const dogState = newPet(daytime);
  const mouseState = newPet(daytime);
  const book = { selected:'dog', pets:{dog:dogState, mouse:mouseState} };
  const saved = checkpoint(book, daytime + 30 * 60000);
  assert.ok(saved.pets.dog.food < dogState.food);
  assert.equal(saved.pets.mouse, mouseState);
  assert.equal(saved.selected, 'dog');
  assert.equal(checkpoint({selected:null, pets:{}}, daytime).selected, null);
});


test('care actions require a need and honor persisted cooldowns', () => {
  const full = { ...newPet(daytime), food:100, water:100, joy:100 };
  assert.equal(careReason(full, 'feed', daytime), 'Not hungry or thirsty');
  assert.equal(careReason(full, 'play', daytime), 'Happy for now');
  assert.equal(careReason(full, 'clean', daytime), 'Already clean');
  assert.equal(careReason(full, 'medicine', daytime), 'Feeling well');
  const thirsty = { ...full, water:50 };
  const fed = care(thirsty, dog, 'feed', daytime);
  assert.equal(fed.water, 82);
  assert.equal(careReason(fed, 'feed', daytime + 1000), 'A little rest first');
  assert.equal(care(fed, dog, 'feed', daytime + 1000).water < 83, true);
  const restored = readSave(JSON.stringify({version:1, selected:'dog', pets:{dog:fed}}), daytime + 1000);
  assert.equal(careReason(restored.pets.dog, 'feed', daytime + 1000), 'A little rest first');
  assert.equal(careReason(restored.pets.dog, 'feed', daytime + 31000), null);
});
test('moods prioritize needs and older saves gain water without losing progress', () => {
  const pet = { ...newPet(daytime), food:100, water:100 };
  assert.equal(petMood({ ...pet, joy:20 }, true), 'sleeping');
  assert.equal(petMood({ ...pet, joy:20 }), 'sad');
  assert.equal(petMood({ ...pet, joy:60 }), 'bored');
  assert.equal(petMood({ ...pet, water:20 }), 'thirsty');
  assert.equal(petMood({ ...pet, food:20 }), 'hungry');
  assert.equal(petMood({ ...pet, poop:1, food:20 }), 'dirty');
  assert.equal(petMood({ ...pet, sick:true, poop:1 }), 'sick');
  const old = { ...pet };
  delete old.water; delete old.lastActions;
  const saved = readSave(JSON.stringify({version:1,selected:'dog',pets:{dog:old}}), daytime);
  assert.equal(saved.pets.dog.water, old.food);
  assert.deepEqual(saved.pets.dog.lastActions, {});
});

test('dolphin progress and its care rhythm survive a saved-game reload', () => {
  const dolphin = PETS.find((item) => item.id === 'dolphin');
  assert.ok(dolphin);
  const initial = newPet(daytime);
  const afterHour = advance(initial, dolphin, daytime + hour);
  assert.ok(afterHour.joy < advance(initial, dog, daytime + hour).joy);
  const fed = care(afterHour, dolphin, 'feed', daytime + hour);
  assert.ok(fed.food > afterHour.food);
  const restored = readSave(JSON.stringify({version:1, selected:'dolphin', pets:{dolphin:fed}}), daytime + hour);
  assert.equal(restored.selected, 'dolphin');
  assert.equal(restored.pets.dolphin.food, fed.food);
  assert.equal(careReason(restored.pets.dolphin, 'feed', daytime + hour + 1000), 'A little rest first');
});

test('difficulty affects care pace and life stages follow calendar time', async () => {
  const { lifeStage } = await import('../src/pet/petLogic.mjs');
  const gentle = newPet(daytime, 'gentle', 123);
  const lively = newPet(daytime, 'lively', 123);
  const gentleLater = advance(gentle, dog, daytime + 20 * 60000);
  const livelyLater = advance(lively, dog, daytime + 20 * 60000);
  assert.ok(livelyLater.food < gentleLater.food);
  assert.ok(livelyLater.joy < gentleLater.joy);
  assert.equal(lifeStage(gentle, daytime + 3 * 24 * hour - 1), 'young');
  assert.equal(lifeStage(gentle, daytime + 3 * 24 * hour), 'grown');
  assert.equal(lifeStage(gentle, daytime + 10 * 24 * hour), 'old');
  assert.equal(lifeStage(gentle, daytime + 365 * 24 * hour), 'old');
});
test('surprises do not reroll on refresh or duplicate across checkpoints', () => {
  const initial = newPet(daytime, 'lively', 123);
  const end = daytime + 2 * hour;
  const whole = advance(initial, dog, end);
  let checkpointed = initial;
  for (let time = daytime + 30 * 60000; time <= end; time += 30 * 60000) checkpointed = advance(checkpointed, dog, time);
  assert.deepEqual(checkpointed.lastSurprise, whole.lastSurprise);
  assert.ok(whole.lastSurprise);
  assert.ok(Math.abs(checkpointed.food - whole.food) < 0.001);
  assert.ok(Math.abs(checkpointed.joy - whole.joy) < 0.001);
  assert.equal(checkpointed.poop, whole.poop);
  const saved = readSave(JSON.stringify({version:1,selected:'dog',pets:{dog:whole}}), end);
  assert.equal(saved.pets.dog.challenge, 'lively');
  assert.equal(saved.pets.dog.bornAt, daytime);
  assert.deepEqual(saved.pets.dog.lastSurprise, whole.lastSurprise);
  assert.deepEqual(advance(saved.pets.dog, dog, end).lastSurprise, whole.lastSurprise);
});
test('older saves receive a steady challenge and begin at the young stage', async () => {
  const { lifeStage } = await import('../src/pet/petLogic.mjs');
  const old = { ...newPet(daytime) };
  delete old.challenge; delete old.bornAt; delete old.eventSeed; delete old.lastSurprise;
  const restored = readSave(JSON.stringify({version:1,selected:'dog',pets:{dog:old}}), daytime + hour);
  assert.equal(restored.pets.dog.challenge, 'steady');
  assert.equal(restored.pets.dog.bornAt, daytime + hour);
  assert.equal(lifeStage(restored.pets.dog, daytime + hour), 'young');
});


test('young friends need food sooner and older friends tire sooner', () => {
  const young = newPet(daytime, 'gentle', 123);
  const grown = { ...young, bornAt:daytime - 4 * 24 * hour };
  const old = { ...young, bornAt:daytime - 11 * 24 * hour };
  const end = daytime + 10 * 60000;
  assert.ok(advance(young, dog, end).food < advance(grown, dog, end).food);
  assert.ok(advance(old, dog, end).energy < advance(grown, dog, end).energy);
});

test('lively friends experience more surprise opportunities than gentle friends', () => {
  const countSurprises = (challenge) => {
    let pet = newPet(daytime, challenge, 123); let count = 0;
    for (let time = daytime + 30 * 60000; time <= daytime + 4 * hour; time += 30 * 60000) {
      const previous = pet.lastSurprise?.at;
      pet = advance(pet, dog, time);
      if (pet.lastSurprise && pet.lastSurprise.at !== previous) count++;
    }
    return count;
  };
  assert.ok(countSurprises('lively') > countSurprises('gentle'));
});


test('a resolved surprise is dismissed by its matching care action', () => {
  const messy = { ...newPet(daytime), poop:1, lastSurprise:{kind:'mess', at:daytime} };
  const cleaned = care(messy, dog, 'clean', daytime);
  assert.equal(cleaned.poop, 0);
  assert.equal(cleaned.lastSurprise, null);
  const hungry = { ...newPet(daytime), food:40, lastSurprise:{kind:'snack', at:daytime} };
  assert.equal(care(hungry, dog, 'feed', daytime).lastSurprise, null);
});

test('new messes are left at the pet position and survive saving and cleaning', async () => {
  const { roamOffset } = await import('../src/pet/petLogic.mjs');
  const end = daytime + 5 * 60000;
  let original, after;
  for (let seed = 0; seed < 100; seed++) {
    original = { ...newPet(daytime, 'lively', seed), wakeUntil:end + 60000 };
    after = advance(original, dog, end);
    if (after.poop > 0) break;
  }
  assert.ok(after.poop > 0);
  assert.equal(after.poopSpots.length, after.poop);
  assert.ok(Math.abs(after.poopSpots[0] - (50 + roamOffset(end, 'young', original.eventSeed))) < 0.0001);
  const restored = readSave(JSON.stringify({version:1, selected:'dog', pets:{dog:after}}), end);
  assert.deepEqual(restored.pets.dog.poopSpots, after.poopSpots);
  const cleaned = care(restored.pets.dog, dog, 'clean', end);
  assert.equal(cleaned.poop, 0);
  assert.deepEqual(cleaned.poopSpots, []);
});
test('legacy messes get stable positions and checkpointing does not duplicate them', () => {
  const pet = { ...newPet(daytime, 'lively', 123), poop:2 };
  delete pet.poopSpots;
  const restored = readSave(JSON.stringify({version:1, selected:'dog', pets:{dog:pet}}), daytime);
  assert.deepEqual(restored.pets.dog.poopSpots, [58, 64]);
  const end = daytime + hour;
  const onePass = advance(restored.pets.dog, dog, end);
  let inParts = restored.pets.dog;
  for (let time = daytime + 5 * 60000; time <= end; time += 5 * 60000) inParts = advance(inParts, dog, time);
  assert.deepEqual(inParts.poopSpots, onePass.poopSpots);
});

test('uncleaned mess causes illness only after the grace period, and cleaning prevents it', async () => {
  const { MESS_LIMIT } = await import('../src/pet/petLogic.mjs');
  const calmDog = { ...dog, poopHours:1e12, leastWeather:'none' };
  const messy = { ...newPet(daytime), poop:1, poopSpots:[40], messSince:daytime };
  assert.equal(advance(messy, calmDog, daytime + MESS_LIMIT - 1).sick, false);
  const sick = advance(messy, calmDog, daytime + MESS_LIMIT);
  assert.equal(sick.sick, true);
  assert.equal(sick.sickReason, 'mess');
  const cleaned = care(messy, calmDog, 'clean', daytime + 10 * 60000);
  assert.equal(cleaned.messSince, null);
  assert.equal(advance(cleaned, calmDog, daytime + MESS_LIMIT + 60000).sick, false);
  const treated = care(sick, calmDog, 'medicine', daytime + MESS_LIMIT);
  assert.equal(treated.sickReason, null);
  assert.equal(advance(treated, calmDog, daytime + MESS_LIMIT + 10 * 60000).sick, false);
});
test('game cycles all four seasons and every preference can occur', async () => {
  const { weatherAt } = await import('../src/pet/petLogic.mjs');
  const week = 7 * 24 * hour;
  const readings = Array.from({length:8}, (_, i) => weatherAt(i * week + (i % 2 ? 6 * hour : 0)));
  assert.deepEqual(new Set(readings.map((item) => item.season)), new Set(['Spring','Summer','Autumn','Winter']));
  const possible = new Set(Array.from({length:28}, (_, i) => weatherAt(i * 6 * hour).weather));
  // Check a full four-season cycle, with both weather states in each season.
  for (let time = 0; time < 4 * week; time += 6 * hour) possible.add(weatherAt(time).weather);
  for (const pet of PETS) { assert.ok(possible.has(pet.favoriteWeather)); assert.ok(possible.has(pet.leastWeather)); }
});
test('tricky weather adds a repeatable sickness chance without rerolling on checkpoints', async () => {
  const { weatherAt } = await import('../src/pet/petLogic.mjs');
  const five = 5 * 60000;
  let rainy = 0;
  while (weatherAt(rainy).weather !== dog.leastWeather) rainy += 6 * hour;
  const safeDog = { ...dog, poopHours:1e12 };
  const safeWeatherDog = { ...safeDog, leastWeather:'none' };
  let sickSeed;
  for (let seed = 0; seed < 1000; seed++) {
    const pet = newPet(rainy, 'steady', seed);
    if (advance(pet, safeDog, rainy + five).sickReason === 'weather') { sickSeed = seed; break; }
  }
  assert.notEqual(sickSeed, undefined);
  const pet = newPet(rainy, 'steady', sickSeed);
  const whole = advance(pet, safeDog, rainy + five);
  const split = advance(advance(pet, safeDog, rainy + 60000), safeDog, rainy + five);
  assert.equal(whole.sickReason, 'weather');
  assert.equal(split.sickReason, 'weather');
  assert.equal(advance(pet, safeWeatherDog, rainy + five).sick, false);
  const saved = readSave(JSON.stringify({version:1,selected:'dog',pets:{dog:whole}}), rainy + five);
  assert.equal(saved.pets.dog.sickReason, 'weather');
});

test('three fresh messes still have the full cleaning window', async () => {
  const { MESS_LIMIT } = await import('../src/pet/petLogic.mjs');
  const calmDog = { ...dog, poopHours:1e12, leastWeather:'none' };
  const pet = { ...newPet(daytime), poop:3, poopSpots:[35,50,65], messSince:daytime };
  assert.equal(advance(pet, calmDog, daytime + 60000).sick, false);
  assert.equal(advance(pet, calmDog, daytime + MESS_LIMIT).sickReason, 'mess');
});

test('shelter reduces tricky-weather illness without eliminating it', async () => {
  const { weatherAt } = await import('../src/pet/petLogic.mjs');
  let rainy = 0;
  while (weatherAt(rainy).weather !== dog.leastWeather) rainy += 6 * hour;
  const calmDog = { ...dog, poopHours:1e12 };
  let outsideCases = 0, shelteredCases = 0;
  for (let seed = 0; seed < 5000; seed++) {
    const pet = newPet(rainy, 'steady', seed);
    const outside = advance(pet, calmDog, rainy + 5 * 60000);
    const sheltered = advance({ ...pet, sheltered:true }, calmDog, rainy + 5 * 60000);
    if (outside.sickReason === 'weather') outsideCases++;
    if (sheltered.sickReason === 'weather') { shelteredCases++; assert.equal(outside.sickReason, 'weather'); }
  }
  assert.ok(shelteredCases > 0);
  assert.ok(shelteredCases < outsideCases);
});
test('sheltered pets still need clean homes and leave new messes at their shelter', async () => {
  const { MESS_LIMIT } = await import('../src/pet/petLogic.mjs');
  const calmDog = { ...dog, poopHours:1e12, leastWeather:'none' };
  const dirty = { ...newPet(daytime), sheltered:true, poop:1, poopSpots:[65], messSince:daytime };
  assert.equal(advance(dirty, calmDog, daytime + MESS_LIMIT).sickReason, 'mess');
  const hungry = { ...newPet(daytime), sheltered:true, food:17 };
  assert.equal(advance(hungry, calmDog, daytime + 60000).sickReason, 'hunger');
  let result;
  for (let seed = 0; seed < 100; seed++) {
    result = advance({ ...newPet(daytime, 'lively', seed), sheltered:true }, dog, daytime + 5 * 60000);
    if (result.poop > 0) break;
  }
  assert.ok(result.poop > 0);
  assert.equal(result.poopSpots[0], 65);
});
