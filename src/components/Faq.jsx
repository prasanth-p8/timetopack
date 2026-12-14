import { FAQ } from '../data.js';

export default function Faq() {
  return (
    <section className="band" id="faq"><div className="wrap">
      <h2>Good to know</h2>
      <div className="faq">
        {FAQ.map((f) => (
          <details key={f.q} open={f.open}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
      </div>
    </div></section>
  );
}
