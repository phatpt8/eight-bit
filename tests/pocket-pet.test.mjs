import test from 'node:test';
import assert from 'node:assert/strict';
import { PETS, advance, care, checkpoint, newPet, readSave, resting } from '../src/pet/petLogic.mjs';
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
test('a pet makes mess over time and can be cleaned and treated', () => {
  const pet = newPet(daytime);
  const firstMess = advance(pet, dog, daytime + 4 * 60000);
  assert.equal(firstMess.poop, 1);
  const unwell = advance(pet, dog, daytime + hour);
  assert.equal(unwell.poop, 3);
  assert.equal(unwell.sick, true);
  const cleaned = care(unwell, dog, 'clean', daytime + hour);
  const treated = care(cleaned, dog, 'medicine', daytime + hour);
  assert.equal(treated.poop, 0);
  assert.equal(treated.sick, false);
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
