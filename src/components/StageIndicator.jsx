import { useSyncExternalStore } from 'react';
import { PORTFOLIO_CHAPTERS } from '../chapters.js';
import { getActiveChapter, subscribeToChapter } from '../scrollState.js';

export default function StageIndicator() {
  const chapter = useSyncExternalStore(subscribeToChapter, getActiveChapter, () => 0);
  const activeChapter = PORTFOLIO_CHAPTERS[chapter] ?? PORTFOLIO_CHAPTERS[0];

  return (
    <div className="stage" aria-hidden="true">
      <span>Phase 0{chapter + 1}</span> · {activeChapter.label}
    </div>
  );
}
