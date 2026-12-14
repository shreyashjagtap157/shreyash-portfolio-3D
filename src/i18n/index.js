// Locale handling. Only locales listed in LIVE_LOCALES are served.
// Drafts for other locales live in docs/TRANSLATION_REVIEW.md and are NOT loaded until reviewed and added here.
import en from './en.js';

export const LIVE_LOCALES = { en };
export const DEFAULT_LOCALE = 'en';

// Picks the first browser language that has a live locale, otherwise English.
export function pickLocale(languages = []) {
  for (const tag of languages) {
    const base = String(tag || '').toLowerCase().split('-')[0];
    if (LIVE_LOCALES[base]) return base;
  }
  return DEFAULT_LOCALE;
}

export function createT(locale = DEFAULT_LOCALE) {
  const dict = LIVE_LOCALES[locale] || LIVE_LOCALES[DEFAULT_LOCALE];
  return (key) => dict[key] ?? LIVE_LOCALES[DEFAULT_LOCALE][key] ?? key;
}

export const currentLocale = () =>
  typeof navigator === 'undefined' ? DEFAULT_LOCALE : pickLocale(navigator.languages || [navigator.language]);

export const t = createT(currentLocale());
