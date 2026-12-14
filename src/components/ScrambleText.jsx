import { useEffect, useRef, useState } from 'react';

// Scramble reveal: characters cycle through a charset before settling on the
// real text. Disabled under reduced motion (renders plain text).
const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export default function ScrambleText({ children, duration = 1000 }) {
  const target = String(children);
  const [text, setText] = useState(target);
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setText(target);
      setActive(false);
      return;
    }
    // Time-based: the whole reveal takes `duration` ms regardless of heading length or frame rate.
    const chars = target.split('');
    const start = performance.now();
    let raf;
    const frame = (now) => {
      const t = Math.min(1, (now - start) / duration);
      if (t >= 1) {
        setText(target);
        setActive(false);
        return;
      }
      const revealed = Math.floor(t * chars.length);
      // Spaces are kept during the scramble, so words can still wrap on narrow screens.
      setText(
        chars.map((c, i) => (i < revealed || c === ' ' ? c : CHARSET[Math.floor(Math.random() * CHARSET.length)])).join('')
      );
      raf = requestAnimationFrame(frame);
    };
    setActive(true);
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return (
    <span ref={ref} className={`scramble ${active ? 'scramble--active' : ''}`}>
      {/* Screen readers get the real text; the scrambled frames are hidden from them. */}
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{target}</span>
    </span>
  );
}
