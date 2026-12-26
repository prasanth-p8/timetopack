import { useState } from 'react';
import { PACKAGES, PACKAGE_NOTE } from '../data.js';

const inr = (n) => '₹' + n.toLocaleString('en-IN');
const FILTERS = [['all', 'All'], ['pondy', 'Pondicherry'], ['tour', 'Tours']];

function PackageCard({ x, onPick }) {
  return (
    <article className="tag">
      <span className="k">{x.k}</span>
      <h3>{x.t}</h3>
      <div className="price">
        {x.price
          ? <>{x.from && <small>from </small>}{inr(x.price)} <small>/ person</small></>
          : <span className="ask">Ask for price</span>}
      </div>
      <ul>{x.inc.map((i) => <li key={i}>{i}</li>)}</ul>
      <a className="btn" href="#contact" onClick={() => onPick(x.id)}>Book this</a>
    </article>
  );
}

export default function Packages({ onPick }) {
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
      <p className="snote">{PACKAGE_NOTE}</p>
      <div className="pk">
        {list.map((x) => <PackageCard key={x.id} x={x} onPick={onPick} />)}
      </div>
    </div></section>
  );
}
