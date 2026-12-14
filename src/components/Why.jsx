import { WHY, INSTAGRAM } from '../data.js';

export default function Why() {
  return (
    <section className="band" id="why"><div className="wrap">
      <h2>Why groups book Time To Pack</h2>
      <p className="intro">Affordable trips, premium experiences. That's the whole idea.</p>
      <div className="why">
        {WHY.map((w) => <div key={w.b}><b>{w.b}</b><p>{w.p}</p></div>)}
      </div>
      <div className="ig">
        <p><strong>See real trips from real travellers.</strong> Our Instagram highlights show the groups we've hosted, the places we go and every new offer.</p>
        <a className="btn" href={INSTAGRAM} target="_blank" rel="noopener">Follow @time_to_pack_</a>
      </div>
    </div></section>
  );
}
