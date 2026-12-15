import { SERVICES, RENTALS, HOW_IT_WORKS, WHATSAPP } from '../data.js';

const ICONS = {
  pondy: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M20 40 L22 14 H30 L32 40Z" fill="var(--teal)" /><rect x="21" y="10" width="10" height="6" rx="1" fill="var(--coral)" /></>,
  globe: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><circle cx="26" cy="26" r="13" fill="none" stroke="var(--teal)" strokeWidth="3" /><path d="M13 26 H39 M26 13 C19 20 19 32 26 39 C33 32 33 20 26 13" stroke="var(--teal)" strokeWidth="2.5" fill="none" /></>,
  plane: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M12 30 L40 18 L42 22 L30 28 L28 38 L24 39 L24 30 L16 33Z" fill="var(--teal)" /></>,
  group: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><circle cx="19" cy="22" r="5" fill="var(--teal)" /><circle cx="33" cy="22" r="5" fill="var(--coral)" /><path d="M10 38 C11 30 27 30 28 38Z" fill="var(--teal)" /><path d="M24 38 C25 30 41 30 42 38Z" fill="var(--coral)" /></>,
  bike: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><circle cx="16" cy="32" r="7" fill="none" stroke="var(--teal)" strokeWidth="3" /><circle cx="36" cy="32" r="7" fill="none" stroke="var(--teal)" strokeWidth="3" /><path d="M16 32 L23 21 L36 32 M23 21 H31 L29 17 H33" fill="none" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></>,
  car: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M15 23 L19 15 H33 L37 23Z" fill="var(--teal)" /><rect x="9" y="22" width="34" height="11" rx="4" fill="var(--teal)" /><circle cx="18" cy="34" r="4" fill="var(--coral)" /><circle cx="34" cy="34" r="4" fill="var(--coral)" /></>,
  van: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><rect x="8" y="15" width="30" height="19" rx="3" fill="var(--teal)" /><path d="M38 21 H42 L45 28 V34 H38Z" fill="var(--teal)" /><rect x="12" y="19" width="8" height="6" rx="1" fill="var(--teal2)" /><rect x="23" y="19" width="8" height="6" rx="1" fill="var(--teal2)" /><circle cx="16" cy="35" r="4" fill="var(--coral)" /><circle cx="37" cy="35" r="4" fill="var(--coral)" /></>,
  camera: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><rect x="20" y="14" width="11" height="6" rx="1.5" fill="var(--teal)" /><rect x="11" y="18" width="30" height="20" rx="4" fill="var(--teal)" /><circle cx="26" cy="28" r="6.5" fill="var(--teal2)" /><circle cx="26" cy="28" r="3.5" fill="var(--coral)" /></>,
  boat: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M14 20 H38 L35 16 H17Z" fill="var(--coral)" /><path d="M17 20 V30 M35 20 V30" stroke="var(--teal)" strokeWidth="2.5" /><path d="M10 30 H42 L37 38 H15Z" fill="var(--teal)" /></>,
  kayak: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M7 31 Q26 39 45 31 Q26 25 7 31Z" fill="var(--teal)" /><path d="M15 15 L37 41" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" /><ellipse cx="14" cy="14" rx="3" ry="5.5" transform="rotate(-40 14 14)" fill="var(--coral)" /><ellipse cx="38" cy="42" rx="3" ry="5.5" transform="rotate(-40 38 42)" fill="var(--coral)" /></>,
  pottery: <><circle cx="26" cy="26" r="26" fill="var(--teal2)" /><path d="M20 13 H32 V17 C32 20 38 23 38 30 C38 37 32 40 26 40 C20 40 14 37 14 30 C14 23 20 20 20 17Z" fill="var(--teal)" /><rect x="15" y="27" width="22" height="3.5" fill="var(--coral)" /></>,
};

const inr = (n) => '₹' + n.toLocaleString('en-IN');
const bookLink = (name) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Time To Pack! I'd like to book: ${name}.`)}`;

export default function Services() {
  return (
    <section className="band" id="services"><div className="wrap">
      <p className="eyebrow">What we do</p>
      <h2>Our services</h2>
      <p className="intro">One team for the whole trip. Tell us where, when and how many. We handle the stay, the ride, the activities and the photos, so your group just turns up and enjoys it.</p>
      <div className="svc">
        {SERVICES.map((s) => (
          <article key={s.h}>
            <svg viewBox="0 0 52 52" aria-hidden="true">{ICONS[s.icon]}</svg>
            <div>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
              <ul>{s.list.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="svc-link" href="#contact">Plan this trip <span aria-hidden="true">→</span></a>
            </div>
          </article>
        ))}
      </div>
      <h3 className="sub-h" id="rentals">Rentals &amp; activities in Pondicherry</h3>
      <p className="intro">Add a ride or an experience to your trip, or book one on its own.</p>
      <div className="rent">
        {RENTALS.map((r) => (
          <article key={r.t}>
            <svg viewBox="0 0 52 52" aria-hidden="true">{ICONS[r.icon]}</svg>
            <h4>{r.t}</h4>
            <p className="rent-d">{r.d}</p>
            <p className="rent-price">
              {r.from && <small>from </small>}{inr(r.price)}{r.unit && <small className="rent-unit"> {r.unit}</small>}
            </p>
            <a className="btn rent-btn" href={bookLink(r.t)} target="_blank" rel="noopener" aria-label={`Book ${r.t} on WhatsApp`}><span className="rent-long">Book on WhatsApp</span><span className="rent-short">Book now</span></a>
          </article>
        ))}
      </div>
      <p className="snote">Prices are starting rates in ₹. Message us with your dates for exact rates and availability.</p>
      <ol className="steps" aria-label="How it works">
        {HOW_IT_WORKS.map((st, i) => (
          <li key={st.b}><span className="num" aria-hidden="true">{i + 1}</span><div><b>{st.b}</b><p>{st.p}</p></div></li>
        ))}
      </ol>
    </div></section>
  );
}
