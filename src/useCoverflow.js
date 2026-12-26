import { useEffect } from 'react';

// 3D photo strip: the middle photo faces you, the others turn away and recede.
// Adapted from 21st.dev "Perspective Gallery": https://21st.dev/@sarmaasis/components/perspective-gallery
// Driven by the strip's own scroll position, so swiping, arrow buttons and keys all work as normal.
const START = 3; // photo shown first, so there are photos on both sides

export default function useCoverflow(ref, gap) {
  useEffect(() => {
    const strip = ref.current;
    if (!strip || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const figures = [...strip.children];
    let raf = 0;

    const draw = () => {
      raf = 0;
      const w = figures[0].offsetWidth;
      const pos = strip.scrollLeft / (w + gap);
      figures.forEach((fig, i) => {
        const d = i - pos;
        const a = Math.min(Math.abs(d), 3);
        const turn = Math.max(-1, Math.min(1, -d)) * 38;
        const pull = -Math.sign(d) * a * w * 0.22; // tuck side photos behind the middle one
        fig.firstElementChild.style.transform =
          `perspective(1100px) translate3d(${pull}px,0,${-a * 110}px) rotateY(${turn}deg)`;
        fig.style.zIndex = 10 - Math.round(a * 3);
        fig.style.setProperty('--cap', 1 - Math.min(a, 1));
      });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(draw); };

    strip.classList.add('flow');
    strip.scrollTo({ left: START * (figures[0].offsetWidth + gap), behavior: 'instant' });
    draw();
    strip.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    return () => {
      strip.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      cancelAnimationFrame(raf);
    };
  }, [ref, gap]);
}
