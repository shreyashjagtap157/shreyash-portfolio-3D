import { useEffect, useState } from 'react';

const PHASES = ['Initialising', 'Loading scene', 'Compiling shaders', 'Building portfolio', 'Ready'];

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2600;
    let raf;
    let completionTimer;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setFading(true);
        completionTimer = setTimeout(onDone, 600);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (completionTimer) clearTimeout(completionTimer);
    };
  }, [onDone]);

  const phase = PHASES[Math.min(PHASES.length - 1, Math.floor(progress / 21))];

  return (
    <div className={`loader ${fading ? 'loader--out' : ''}`} role="status" aria-live="polite">
      <div className="loader__phase">{phase}</div>
      <div className="loader__count">{String(progress).padStart(3, '0')}</div>
      <div className="loader__bar"><span style={{ transform: `scaleX(${progress / 100})` }} /></div>
    </div>
  );
}
