import { VIDEOS } from '../data.js';
import useCarousel from '../useCarousel.js';
import Arrows from './Arrows.jsx';

export default function Videos() {
  const { ref, step, onKeyDown } = useCarousel(18);
  return (
    <section className="band" id="videos"><div className="wrap">
      <div className="ghead">
        <div><h2>Watch the trip vibes</h2><p className="intro">Reels from our trips. Tap any video to watch it on Instagram.</p></div>
        <Arrows step={step} label="videos" />
      </div>
      <div className="vids" ref={ref} tabIndex={0} aria-label="Trip videos" onKeyDown={onKeyDown}>
        {VIDEOS.map((v) => (
          <a key={v.url} className="vid" href={v.url} target="_blank" rel="noopener">
            <img src={v.img} alt={v.alt} loading="lazy" width="360" height="640" />
            <span className="vt"><b>{v.b}</b>{v.s}<i>Watch on Instagram ↗</i></span>
          </a>
        ))}
      </div>
    </div></section>
  );
}
