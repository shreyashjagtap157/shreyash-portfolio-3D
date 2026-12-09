import assert from 'node:assert/strict';
import { PORTFOLIO_CHAPTERS } from '../src/chapters.js';
import {
  getActiveChapter,
  scrollState,
  subscribeToChapter,
  updatePointerState,
  updateScrollState,
} from '../src/scrollState.js';

const expected = [
  ['top', 'Seed'],
  ['about', 'Principles'],
  ['work', 'Projects'],
  ['experience', 'Path'],
  ['stack', 'Capabilities'],
  ['contact', 'Contact'],
];

assert.deepEqual(PORTFOLIO_CHAPTERS.map(({ id, label }) => [id, label]), expected);
assert.equal(new Set(PORTFOLIO_CHAPTERS.map(({ id }) => id)).size, expected.length);

let notifications = 0;
const unsubscribe = subscribeToChapter(() => { notifications += 1; });
updateScrollState(0.2, 1);
assert.equal(scrollState.p, 0.2);
assert.equal(getActiveChapter(), 1);
assert.equal(notifications, 1);

updateScrollState(0.25, 1);
assert.equal(scrollState.p, 0.25);
assert.equal(notifications, 1, 'progress-only changes should not notify chapter subscribers');

updateScrollState(0.7, 4);
assert.equal(getActiveChapter(), 4);
assert.equal(notifications, 2);

unsubscribe();
updateScrollState(0.9, 5);
assert.equal(getActiveChapter(), 5);
assert.equal(notifications, 2, 'unsubscribed listeners must not be called');

updatePointerState(-0.5, 0.75);
assert.equal(scrollState.pointerX, -0.5);
assert.equal(scrollState.pointerY, 0.75);

console.log('Scroll-state tests passed: chapter registry, subscriptions, progress, and pointer state.');
