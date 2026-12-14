import { useRef } from 'react';

// Scroll-snap carousel helpers: arrow buttons and left/right keys move one card at a time.
export default function useCarousel(gap) {
  const ref = useRef(null);
  const step = (d) => {
    const el = ref.current;
    const first = el?.firstElementChild;
    if (first) el.scrollBy({ left: d * (first.offsetWidth + gap), behavior: 'smooth' });
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  return { ref, step, onKeyDown };
}
