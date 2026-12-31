import test from 'node:test';
import assert from 'node:assert/strict';
import { blankPage, copyPage, movePage, newStory, readStory, resetPageWorld } from '../src/builder/story.mjs';
const landscapes = new Set(['wheat','beach']);
const items = new Set(['girl','dog']);
test('story files preserve pages, writing and independent scene objects', () => {
  const story = newStory(); story.title='A little adventure'; story.challenge='lost'; story.pages[0].text='Where is my hat?';
  story.pages.push({...copyPage(story.pages[0],2), landscape:'beach'});
  const restored = readStory(JSON.stringify(story),landscapes,items);
  assert.deepEqual(restored,story);
  restored.pages[1].characters[0].x=100;
  assert.notEqual(restored.pages[0].characters[0].x,100);
});
test('page ordering and blank pages preserve identities', () => {
  const pages = [blankPage(1),blankPage(2),blankPage(3)];
  assert.deepEqual(movePage(pages,1,-1).map(p=>p.id),[2,1,3]);
  assert.equal(movePage(pages,0,-1),pages);
});
test('invalid, oversized or unsupported stories are rejected without partial loading', () => {
  assert.equal(readStory('{',landscapes,items),null);
  const story = newStory(); story.pages[0].characters[0].type='missing';
  assert.equal(readStory(JSON.stringify(story),landscapes,items),null);
  assert.equal(readStory(' '.repeat(256001),landscapes,items),null);
  const duplicate = newStory(); duplicate.pages.push(blankPage(1));
  assert.equal(readStory(JSON.stringify(duplicate),landscapes,items),null);
});

test('storybook friends survive a story save and restore', () => {
  const story = newStory();
  const types = ['knight', 'princess', 'dragon', 'donkey', 'wizard', 'witch', 'king', 'queen', 'unicorn'];
  for (const [index, type] of types.entries()) story.pages[0].characters.push({ id:index + 3, type, x:30 + index * 30, y:140, seed:index + 3 });
  const allowedItems = new Set([...items, ...types]);
  const restored = readStory(JSON.stringify(story), landscapes, allowedItems);
  assert.deepEqual(restored, story);
});

test('resetting one world restores defaults while keeping its story text and identity', () => {
  const story = newStory();
  const changed = {...blankPage(2), text:'A secret in the forest', landscape:'beach', characters:[{ id:9, type:'dog', x:80, y:120, seed:9 }], animated:true, thoughts:false};
  story.pages.push(changed);
  const reset = resetPageWorld(changed, false);
  assert.equal(reset.id, 2);
  assert.equal(reset.text, changed.text);
  assert.equal(reset.landscape, 'wheat');
  assert.deepEqual(reset.characters, story.pages[0].characters);
  assert.equal(reset.animated, false);
  assert.equal(reset.thoughts, true);
  reset.characters[0].x = 10;
  assert.equal(story.pages[0].characters[0].x, 154);
  assert.equal(story.pages[1].landscape, 'beach');
});
