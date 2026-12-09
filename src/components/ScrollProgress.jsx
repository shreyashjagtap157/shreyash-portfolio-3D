import { useEffect, useRef } from 'react';
import { scrollState } from '../scrollState.js';

// Order must match the chapters in Scene.jsx and STAGES in StageIndicator.jsx.
export const CHAPTER_IDS = ['top', 'about', 'work', 'experience', 'stack', 'contact'];

export default function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let offsets = [];
    const measure = () => {
      offsets = CHAPTER_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
    };
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      scrollState.p = p;
      bar.current.style.transform = `scaleX(${p})`;
      const probe = window.scrollY + window.innerHeight * 0.5;
      let c = 0;
      offsets.forEach((o, i) => { if (probe >= o) c = i; });
      scrollState.chapter = c;
    };
    const onResize = () => { measure(); onScroll(); };
    measure();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);
  return <div className="progress" aria-hidden="true"><span ref={bar} /></div>;
}
