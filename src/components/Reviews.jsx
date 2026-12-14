import { REVIEWS, MAPS } from '../data.js';

export default function Reviews() {
  return (
    <section className="band" id="reviews"><div className="wrap">
      <h2>What travellers say on Google</h2>
      <div className="score">
        <b>4.9</b>
        <div><div className="stars" aria-label="4.9 out of 5 stars">★★★★★</div><span>Based on 44 Google reviews</span></div>
      </div>
      <div className="rv">
        {REVIEWS.map((r) => (
          <figure key={r.name}>
            <div className="stars" aria-label="5 stars">★★★★★</div>
            <blockquote>"{r.q}"</blockquote>
            <figcaption>{r.name}<span>Google review</span></figcaption>
          </figure>
        ))}
      </div>
      <a className="btn gl" href={MAPS} target="_blank" rel="noopener">Read all reviews on Google</a>
    </div></section>
  );
}
