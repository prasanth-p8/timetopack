import { GALLERY } from '../data.js';
import useCarousel from '../useCarousel.js';
import useCoverflow from '../useCoverflow.js';
import Arrows from './Arrows.jsx';

export default function Gallery() {
  const { ref, step, onKeyDown } = useCarousel(16);
  useCoverflow(ref, 16);
  // Clicking a side photo brings it to the middle.
  const center = (e, i) => ref.current.scrollTo({ left: i * (e.currentTarget.offsetWidth + 16), behavior: 'smooth' });
  return (
    <section className="band" id="gallery" style={{ paddingTop: 0 }}><div className="wrap">
      <div className="ghead"><h2>Straight from our trips</h2><Arrows step={step} label="photos" /></div>
      <div className="gal" ref={ref} tabIndex={0} aria-label="Trip photos" onKeyDown={onKeyDown}>
        {GALLERY.map((g, i) => (
          <figure key={g.cap} onClick={(e) => center(e, i)}>
            <div className="g3"><img src={g.img} alt={g.alt} loading="lazy" /><figcaption>{g.cap}</figcaption></div>
          </figure>
        ))}
      </div>
    </div></section>
  );
}
