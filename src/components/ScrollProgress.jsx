import { useEffect, useRef } from 'react';
import { PORTFOLIO_CHAPTERS, resolveActiveChapter } from '../chapters.js';
import { updatePointerState, updateScrollState } from '../scrollState.js';

const CHAPTER_IDS = PORTFOLIO_CHAPTERS.map(({ id }) => id);

export default function ScrollProgress() {
  const bar = useRef(null);

  useEffect(() => {
    let updateFrame = 0;

    // Re-read section positions during each scheduled scroll update. Caching once at mount
    // is incorrect when fonts, responsive layout, reveal content, or viewport size changes.
    const update = () => {
      if (updateFrame) return;
      updateFrame = requestAnimationFrame(() => {
        updateFrame = 0;
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${progress})`;

        const sectionOffsets = CHAPTER_IDS.map((id) => {
          const element = document.getElementById(id);
          return element ? element.getBoundingClientRect().top + scrollY : Number.NaN;
        });
        const probeY = scrollY + window.innerHeight * 0.5;
        updateScrollState(progress, resolveActiveChapter(probeY, sectionOffsets));
      });
    };

    const onPointerMove = (event) => {
      // The canvas intentionally ignores pointer events so native links and touch scrolling work.
      // Track the window pointer instead, then let the scene apply a subtle parallax response.
      const x = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const y = 1 - (event.clientY / Math.max(window.innerHeight, 1)) * 2;
      updatePointerState(x, y);
    };

    const main = document.querySelector('main');
    const layoutObserver = typeof ResizeObserver === 'undefined' || !main
      ? null
      : new ResizeObserver(update);
    layoutObserver?.observe(main);

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.fonts?.ready.then(update).catch(() => {});

    return () => {
      cancelAnimationFrame(updateFrame);
      layoutObserver?.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <div className="progress" aria-hidden="true"><span ref={bar} /></div>;
}
