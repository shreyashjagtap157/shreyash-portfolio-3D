// Single source of truth for page-section to 3D-scene chapter mapping.
export function resolveActiveChapter(probeY, sectionOffsets) {
  let activeChapter = 0;
  for (let index = 0; index < sectionOffsets.length; index++) {
    const offset = sectionOffsets[index];
    if (Number.isFinite(offset) && probeY >= offset) activeChapter = index;
  }
  return Math.min(activeChapter, PORTFOLIO_CHAPTERS.length - 1);
}

export const PORTFOLIO_CHAPTERS = Object.freeze([
  Object.freeze({ id: 'top', label: 'Seed' }),
  Object.freeze({ id: 'about', label: 'Principles' }),
  Object.freeze({ id: 'work', label: 'Projects' }),
  Object.freeze({ id: 'experience', label: 'Path' }),
  Object.freeze({ id: 'stack', label: 'Capabilities' }),
  Object.freeze({ id: 'contact', label: 'Contact' }),
]);
