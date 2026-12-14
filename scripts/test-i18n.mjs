// Locale selection tests. Run with `npm test`.
import assert from 'node:assert/strict';
import { pickLocale, createT, LIVE_LOCALES } from '../src/i18n/index.js';

assert.equal(pickLocale(['en-GB']), 'en');
assert.equal(pickLocale(['de-DE', 'en']), 'en', 'German is not live yet, so English is served');
assert.equal(pickLocale([]), 'en');
assert.equal(pickLocale(undefined), 'en');
assert.deepEqual(Object.keys(LIVE_LOCALES), ['en'], 'only English may be live until translations are reviewed');

const t = createT('en');
assert.equal(t('nav.about'), 'About');
assert.equal(t('missing.key'), 'missing.key', 'unknown keys fall back to the key');
assert.equal(createT('xx')('nav.work'), 'Work', 'unknown locale falls back to English');

console.log('i18n tests passed: locale selection, fallback, and live-locale restriction.');
