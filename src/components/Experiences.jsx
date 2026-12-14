import { EXPERIENCES } from '../data.js';

export default function Experiences() {
  return (
    <section className="band" id="experiences"><div className="wrap">
      <h2>What your days look like</h2>
      <div className="exp">
        {EXPERIENCES.map((e) => (
          <div key={e.b} className="ph" style={{ backgroundImage: `url(${e.img})`, ...(e.pos && { backgroundPosition: e.pos }) }}>
            <b>{e.b}</b><span>{e.s}</span>
          </div>
        ))}
      </div>
    </div></section>
  );
}
