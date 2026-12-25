import test from 'node:test';
import assert from 'node:assert/strict';
import { activeIndex, cameraZ, cardState, farRidgeDepth, layerState } from './flightMath.js';

const steps = Array.from({ length: 1001 }, (_, i) => cameraZ(i / 1000, 3));

test('no project is visible while the hero is at rest', () => {
  for (let index = 0; index < 3; index += 1) assert.equal(cardState(0, index).opacity, 0);
});

test('the last project is sharp and visible when the flight ends', () => {
  const end = cameraZ(1, 3);
  assert.equal(activeIndex(end, 3), 2);
  assert.equal(cardState(end, 2).opacity, 1);
  assert.equal(cardState(end, 2).blur, 0);
});

test('every project becomes active once, in order', () => {
  const seen = [];
  steps.forEach((camera) => {
    const active = activeIndex(camera, 3);
    if (seen.at(-1) !== active) seen.push(active);
  });
  assert.deepEqual(seen, [0, 1, 2]);
});

test('a card is invisible before it reaches the 1000px camera plane', () => {
  steps.forEach((camera) => {
    for (let index = 0; index < 3; index += 1) {
      const { z, opacity } = cardState(camera, index);
      if (z >= 650) assert.equal(opacity, 0);
    }
  });
});

test('scenery starts at its drawn size and is gone once the camera reaches it', () => {
  assert.deepEqual(layerState(0, 700), { scale: 1, opacity: 1 });
  assert.equal(layerState(700, 700).opacity, 0);
  assert.equal(layerState(5000, 700).opacity, 0);
  steps.forEach((camera) => assert.ok(Number.isFinite(layerState(camera, 700).scale)));
});

test('the far mountain stays solid behind the text for any number of projects', () => {
  for (let count = 1; count <= 20; count += 1) {
    assert.equal(layerState(cameraZ(1, count), farRidgeDepth(count)).opacity, 1);
  }
});
