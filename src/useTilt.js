import { useEffect } from 'react';

// 3D tilt: cards lean towards the mouse and catch a soft light where it points.
// Adapted from 21st.dev "Optimized Tilt Card": https://21st.dev/@sh20raj/components/optimized-tilt-card
// One listener serves every card. The look (perspective, light, depth) is in styles.css under "3D".
const CARDS = '.copy,.svc article,.rent article,.tag,.exp .ph,.vid,.rv figure';
const MAX = 8; // degrees at the card's edge
const MAX_LARGE = 3; // wide cards need less, or the text gets hard to read

export default function useTilt() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let card = null;
    let point = null;
    let raf = 0;

    const release = () => { card?.classList.remove('tilt'); card = null; };

    const draw = () => {
      raf = 0;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (point.x - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (point.y - r.top) / r.height));
      const max = r.width > 420 ? MAX_LARGE : MAX;
      card.style.setProperty('--rx', `${(0.5 - y) * 2 * max}deg`);
      card.style.setProperty('--ry', `${(x - 0.5) * 2 * max}deg`);
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.classList.add('tilt');
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return; // touch keeps normal scrolling and tapping
      let next = e.target.closest?.(CARDS) ?? null;
      if (next?.classList.contains('reveal')) next = null; // still flipping into view
      if (next !== card) { release(); card = next; }
      point = { x: e.clientX, y: e.clientY };
      if (card && !raf) raf = requestAnimationFrame(draw);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', release);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', release);
      cancelAnimationFrame(raf);
      release();
    };
  }, []);
}
