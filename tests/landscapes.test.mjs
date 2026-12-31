import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LANDSCAPES, LANDSCAPE_GROUPS, landscapeGroupFor } from '../src/builder/landscapes.mjs';
import { newStory, readStory } from '../src/builder/story.mjs';

test('every setting appears once in an identifiable group', () => {
  const ids = LANDSCAPES.map((scene) => scene.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const group of LANDSCAPE_GROUPS) {
    assert.ok(group.scenes.length > 0);
    for (const scene of group.scenes) assert.equal(landscapeGroupFor(scene.id), group.id);
  }
});
test('each new and existing setting survives story serialization', () => {
  const sceneIds = new Set(LANDSCAPES.map((scene) => scene.id));
  const items = new Set(['girl', 'dog']);
  for (const landscape of sceneIds) {
    const story = newStory(); story.pages[0].landscape = landscape;
    assert.equal(readStory(JSON.stringify(story), sceneIds, items)?.pages[0].landscape, landscape);
  }
  for (const id of ['forest', 'castle', 'underwater', 'wheat', 'beach', 'tropical', 'storm', 'mountain', 'city', 'city-morning', 'office', 'stage', 'boxing', 'space']) assert.ok(sceneIds.has(id), `old scene ${id} is retained`);
});
