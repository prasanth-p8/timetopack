import { useState } from 'react';
import { REVIEWS, MAPS } from '../data.js';

// Same palette idea as Google's letter avatars, picked from the name so it stays stable.
const TONES = ['#c2410c', '#0f766e', '#7c3aed', '#1d4ed8', '#be185d', '#4d7c0f', '#b45309'];
const tone = (name) => TONES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % TONES.length];

function Avatar({ name, photo }) {
  const [broken, setBroken] = useState(false);
  if (photo && !broken) {
    return <img className="rv-av" src={photo} alt="" width="44" height="44" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />;
  }
  return <span className="rv-av" style={{ background: tone(name) }} aria-hidden="true">{name.trim()[0].toUpperCase()}</span>;
}

export default function Reviews() {
  return (
    <section className="band" id="reviews"><div className="wrap">
      <h2>What travellers say on Google</h2>
      <div className="score">
        <b>4.9</b>
        <div><div className="stars" aria-label="4.9 out of 5 stars">★★★★★</div><span>Based on 45 Google reviews</span></div>
      </div>
      <div className="rv">
        {REVIEWS.map((r) => (
          <figure key={r.name}>
            <div className="stars" aria-label="5 stars">★★★★★</div>
            <blockquote>"{r.q}"</blockquote>
            <figcaption><Avatar name={r.name} photo={r.photo} /><div>{r.name}<span>Google review</span></div></figcaption>
          </figure>
        ))}
      </div>
      <a className="btn gl" href={MAPS} target="_blank" rel="noopener">Read all reviews on Google</a>
    </div></section>
  );
}
