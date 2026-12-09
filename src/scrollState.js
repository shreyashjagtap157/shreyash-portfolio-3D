// Shared scroll and pointer input consumed by the 3D scene and chapter indicator.
// Keep the frame-critical values mutable; publish only chapter changes to React subscribers.
export const scrollState = {
  p: 0,
  chapter: 0,
  pointerX: 0,
  pointerY: 0,
};

const chapterSubscribers = new Set();

export function updateScrollState(progress, chapter) {
  scrollState.p = progress;
  if (scrollState.chapter === chapter) return;

  scrollState.chapter = chapter;
  chapterSubscribers.forEach((subscriber) => subscriber());
}

export function updatePointerState(x, y) {
  scrollState.pointerX = x;
  scrollState.pointerY = y;
}

export function subscribeToChapter(subscriber) {
  chapterSubscribers.add(subscriber);
  return () => chapterSubscribers.delete(subscriber);
}

export function getActiveChapter() {
  return scrollState.chapter;
}
