import { useEffect, useRef } from 'react';
import { PORTFOLIO_CHAPTERS } from '../chapters.js';
import { updatePointerState, updateScrollState } from '../scrollState.js';

const CHAPTER_IDS = PORTFOLIO_CHAPTERS.map(({ id }) => id);

export default function ScrollProgress() {
  const bar = useRef(null);

  useEffect(() => {
    let offsets = [];
    let measureFrame = 0;

    const measure = () => {
      offsets = CHAPTER_IDS.map((id) => {
        const element = document.getElementById(id);
        return element ? element.getBoundingClientRect().top + window.scrollY : 0;
      });
    };

    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;

      const probe = window.scrollY + window.innerHeight * 0.5;
      let chapter = 0;
      offsets.forEach((offset, index) => {
        if (probe >= offset) chapter = index;
      });

      updateScrollState(progress, chapter);
    };

    const updateAfterLayout = () => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(() => {
        measure();
        update();
      });
    };

    const onPointerMove = (event) => {
      // The canvas intentionally ignores pointer events so native links and touch scrolling work.
      // Track the window pointer instead, then let the scene apply a subtle parallax response.
      const x = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const y = 1 - (event.clientY / Math.max(window.innerHeight, 1)) * 2;
      updatePointerState(x, y);
    };

    measure();
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', updateAfterLayout, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.fonts?.ready.then(updateAfterLayout).catch(() => {});

    return () => {
      cancelAnimationFrame(measureFrame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', updateAfterLayout);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <div className="progress" aria-hidden="true"><span ref={bar} /></div>;
}
