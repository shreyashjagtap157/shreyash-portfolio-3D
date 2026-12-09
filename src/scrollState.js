// Shared, non-reactive scroll state, written by ScrollProgress and read every frame by the 3D scene.
// `chapter` is the index of the page section currently in view (see CHAPTER_IDS in ScrollProgress.jsx).
export const scrollState = { p: 0, chapter: 0 };
