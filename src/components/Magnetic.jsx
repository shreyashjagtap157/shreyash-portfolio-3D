import { useEffect, useRef } from 'react';

// Magnetic hover: a fine-pointer-only effect that pulls a button slightly
// toward the cursor while hovered. Disabled under reduced motion.
export default function Magnetic({ children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    let x = 0, y = 0, lx = 0, ly = 0, raf;
    const move = (ev) => {
      const rect = el.getBoundingClientRect();
      x = (ev.clientX - rect.left - rect.width / 2) * 0.35;
      y = (ev.clientY - rect.top - rect.height / 2) * 0.35;
    };
    const loop = () => {
      lx += (x - lx) * 0.22;
      ly += (y - ly) * 0.22;
      el.style.transform = `translate(${lx}px, ${ly}px)`;
      raf = requestAnimationFrame(loop);
    };
    const enter = () => { el.addEventListener('pointermove', move, { passive: true }); raf = requestAnimationFrame(loop); };
    const leave = () => {
      el.removeEventListener('pointermove', move);
      lx = 0; ly = 0;
      el.style.transform = '';
    };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <span ref={ref} style={{ display: 'inline-block' }} {...rest}>{children}</span>;
}
