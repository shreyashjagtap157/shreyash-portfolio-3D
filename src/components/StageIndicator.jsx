import { useEffect, useState } from 'react';
import { scrollState } from '../scrollState.js';

// Labels follow the scene chapters in docs/SCENE_SPEC.md (section 2).
export const STAGES = ['Seed', 'Principles', 'Projects', 'Path', 'Capabilities', 'Contact'];

export default function StageIndicator() {
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setChapter((c) => (c === scrollState.chapter ? c : scrollState.chapter)), 120);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="stage" aria-hidden="true">
      <span>Phase 0{chapter + 1}</span> · {STAGES[chapter]}
    </div>
  );
}
