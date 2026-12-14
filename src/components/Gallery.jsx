import { GALLERY } from '../data.js';
import useCarousel from '../useCarousel.js';
import Arrows from './Arrows.jsx';

export default function Gallery() {
  const { ref, step, onKeyDown } = useCarousel(16);
  return (
    <section className="band" id="gallery" style={{ paddingTop: 0 }}><div className="wrap">
      <div className="ghead"><h2>Straight from our trips</h2><Arrows step={step} label="photos" /></div>
      <div className="gal" ref={ref} tabIndex={0} aria-label="Trip photos" onKeyDown={onKeyDown}>
        {GALLERY.map((g) => (
          <figure key={g.cap}><img src={g.img} alt={g.alt} loading="lazy" /><figcaption>{g.cap}</figcaption></figure>
        ))}
      </div>
    </div></section>
  );
}
