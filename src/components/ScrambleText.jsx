import { useEffect, useRef, useState } from 'react';

// Scramble reveal: characters cycle through a charset before settling on the
// real text. Disabled under reduced motion (renders plain text).
const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export default function ScrambleText({ children, duration = 1.2 }) {
  const [text, setText] = useState(String(children));
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setText(String(children));
      setActive(false);
      return;
    }
    const el = ref.current;
    const target = String(children);
    const chars = target.split('');
    const steps = Math.max(8, Math.round(target.length * 2.5));
    let frame = 0;
    let raf;
    const loop = () => {
      const t = frame / steps;
      if (t >= 1) {
        setText(target);
        setActive(false);
        return;
      }
      const revealed = Math.floor(t * chars.length);
      const next = chars.map((c, i) =>
        i < revealed ? c : CHARSET[Math.floor(Math.random() * CHARSET.length)]
      ).join('');
      setText(next);
      frame += 1;
      raf = requestAnimationFrame(loop);
    };
    setActive(true);
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [children, duration]);
  return (
    <span ref={ref} className={`scramble ${active ? 'scramble--active' : ''}`}>
      {text}
    </span>
  );
}
