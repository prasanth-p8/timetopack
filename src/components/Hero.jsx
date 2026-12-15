import { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data.js';

const DELAY = 5000; // ms each photo stays on screen
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Hero() {
  const n = HERO_SLIDES.length;
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  // Only the first photo loads with the page; the rest follow once the page has finished loading.
  const [loadRest, setLoadRest] = useState(false);
  const touchX = useRef(null);

  const go = (i) => setCur((i + n) % n);
  const step = (d) => setCur((c) => (c + d + n) % n);

  useEffect(() => {
    const go = () => setLoadRest(true);
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);

  // Visitors who turned off animations: no autoplay (checked after load so the pre-rendered page matches).
  useEffect(() => { if (reducedMotion()) setPlaying(false); }, []);

  // Auto-advance, paused while the visitor hovers/focuses the banner or the tab is hidden.
  useEffect(() => {
    if (!playing || hovering) return;
    const t = setTimeout(() => { if (!document.hidden) step(1); }, DELAY);
    return () => clearTimeout(t);
  }, [cur, playing, hovering]);

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <section className="hero" id="top"><div className="wrap">
      <div className="copy">
        <div className="tags"><span>Pondicherry specialists</span><span>Domestic &amp; international</span></div>
        <h1><span className="script">Pondicherry tour packages &amp; group trips</span> Pack your bag. We've planned the rest.</h1>
        <p className="lead">Affordable trips with premium experiences: stays, vehicle, mangrove boating and photos, sorted for your group.</p>
        <div className="btns">
          <a className="btn wa" href="#contact">Plan my trip on WhatsApp</a>
          <a className="btn ghost" href="#packages">See packages</a>
        </div>
      </div>

      <div
        className="hs"
        role="region"
        aria-roledescription="carousel"
        aria-label="Trip photos"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {HERO_SLIDES.map((s, i) => (
          <figure
            key={s.img}
            className={`hs-slide${i === cur ? ' on' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${s.cap}`}
            aria-hidden={i !== cur}
          >
            <img
              src={i === 0 || i === cur || loadRest ? s.img : undefined}
              srcSet={(i === 0 || i === cur || loadRest) && s.img.endsWith('.webp') ? `${s.img.replace('.webp', '-800.webp')} 800w, ${s.img} 1600w` : undefined}
              sizes="(max-width: 860px) 100vw, 62vw"
              alt={s.alt}
              style={{ objectPosition: s.pos }}
              fetchPriority={i === 0 ? 'high' : undefined}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </figure>
        ))}

        <span className="rate"><b>4.9 ★</b> 45 Google reviews</span>

        <div className="hs-ui">
          <span className="hs-cap" key={cur} aria-live="polite">{HERO_SLIDES[cur].cap}</span>
          <div className="hs-dots">
            {HERO_SLIDES.map((s, i) => (
              <button key={s.img} type="button" aria-label={`Show photo ${i + 1}: ${s.cap}`} aria-current={i === cur} onClick={() => go(i)} />
            ))}
          </div>
          <button type="button" className="hs-btn" aria-label="Previous photo" onClick={() => step(-1)}>←</button>
          <button type="button" className="hs-btn" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}>
            {playing ? '❚❚' : '▶'}
          </button>
          <button type="button" className="hs-btn" aria-label="Next photo" onClick={() => step(1)}>→</button>
        </div>
      </div>
    </div></section>
  );
}
