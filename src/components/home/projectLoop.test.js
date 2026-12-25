import test from 'node:test';
import assert from 'node:assert/strict';
import { loopPosition } from './projectLoop.js';

test('the list has no end in either direction', () => {
  assert.equal(loopPosition(1000, 1000), 1000);
  assert.equal(loopPosition(1800, 1000), 1800);
  assert.equal(loopPosition(2000, 1000), 1000);
  assert.equal(loopPosition(800, 1000), 1800);
});
