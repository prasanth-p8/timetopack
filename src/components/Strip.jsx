import { HIGHLIGHTS } from '../data.js';

export default function Strip() {
  return (
    <section className="strip" aria-label="Highlights"><div className="wrap">
      {HIGHLIGHTS.map((h) => <div key={h.b}><b>{h.b}</b><span>{h.s}</span></div>)}
    </div></section>
  );
}
