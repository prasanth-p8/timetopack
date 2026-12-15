import { useState } from 'react';
import { PACKAGES, SEASON_NOTE } from '../data.js';

const inr = (n) => '₹' + n.toLocaleString('en-IN');
const FILTERS = [['all', 'All'], ['pondy', 'Pondicherry'], ['tour', 'Tours']];

function PackageCard({ x, peak, onPick }) {
  const price = peak ? (x.peak ?? x.reg) : x.reg;
  const inc = peak && x.xp ? [...x.inc, x.xp] : x.inc;
  return (
    <article className="tag">
      {peak && x.peak && <span className="ribbon">Christmas &amp; New Year</span>}
      <span className="k">{x.k}</span>
      <h3>{x.t}</h3>
      <div className="price">
        {price
          ? <>{x.from && <small>from </small>}{inr(price)} <small>/ person</small></>
          : <span className="ask">Ask for price</span>}
      </div>
      <ul>{inc.map((i) => <li key={i}>{i}</li>)}</ul>
      <a className="btn" href="#contact" onClick={() => onPick(x.id)}>Book this</a>
    </article>
  );
}

export default function Packages({ season, setSeason, onPick }) {
  const [filter, setFilter] = useState('all');
  const list = PACKAGES.filter((x) => filter === 'all' || x.f === filter);

  return (
    <section className="band" id="packages"><div className="wrap">
      <div className="head">
        <div><h2>Tour packages</h2><p className="intro">Prices are per person. Pondicherry packages need a minimum of 4 people.</p></div>
        <div className="tabs" role="group" aria-label="Filter packages">
          {FILTERS.map(([f, label]) => (
            <button key={f} className="tab" aria-pressed={filter === f} onClick={() => setFilter(f)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="season" role="group" aria-label="Travel dates">
        <button className="sea" aria-pressed={season === 'reg'} onClick={() => setSeason('reg')}>
          <b>Regular days</b><span>Best value, most of the year</span>
        </button>
        <button className="sea peak" aria-pressed={season === 'peak'} onClick={() => setSeason('peak')}>
          <b>Christmas &amp; New Year</b><span>Peak season, festival dates</span>
        </button>
      </div>
      <p className="snote">{SEASON_NOTE[season]}</p>
      <div className="pk">
        {list.map((x) => <PackageCard key={x.id} x={x} peak={season === 'peak'} onPick={onPick} />)}
      </div>
    </div></section>
  );
}
