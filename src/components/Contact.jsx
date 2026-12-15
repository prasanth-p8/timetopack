import { useEffect, useRef, useState } from 'react';
import { track } from '../analytics.js';
import { PACKAGES, PHONES, WHATSAPP, MAPS, INSTAGRAM, ADDRESS } from '../data.js';

const pad = (n) => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const tripLabel = (id) => {
  const p = PACKAGES.find((x) => x.id === id);
  return p ? `${p.k}, ${p.t}` : 'Something else';
};

export default function Contact({ season, trip, setTrip }) {
  const [form, setForm] = useState({ name: '', group: '4', from: '', to: '' });
  const [result, setResult] = useState(null); // null | { error } | { url }
  const nameRef = useRef(null);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const [min, setMin] = useState(undefined);
  useEffect(() => setMin(today()), []);

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) {
      setResult({ error: 'Please add your name so we know who to reply to.' });
      nameRef.current?.focus();
      return;
    }
    const tripText = tripLabel(trip) + (season === 'peak' ? ' (Christmas & New Year)' : '');
    const msg = `Hi Time To Pack! I'm ${name}. I'd like to book: ${tripText}. Group size: ${form.group.trim() || '?'}. Dates: ${form.from || 'flexible'} to ${form.to || 'flexible'}.`;
    // Lead details only (never the visitor's name) go to analytics.
    track('generate_lead', { trip: tripLabel(trip), season: season === 'peak' ? 'christmas_new_year' : 'regular', group_size: Number(form.group) || undefined });
    setResult({ url: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}` });
  };

  return (
    <section className="band" id="contact"><div className="wrap">
      <div>
        <h2>Ready to pack?</h2>
        <p style={{ fontSize: 18, maxWidth: '40ch', margin: '16px 0 22px', fontWeight: 600 }}>
          Fill this in and we'll open WhatsApp with your trip details already typed. Or call us directly.
        </p>
        <div className="nums">{PHONES.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}</a>)}</div>
        <p style={{ marginTop: 18 }}>
          {ADDRESS} · Open 24 hours<br />
          <a href={MAPS} target="_blank" rel="noopener">Get directions</a> · Instagram{' '}
          <a href={INSTAGRAM} target="_blank" rel="noopener">@time_to_pack_</a>
        </p>
      </div>
      <form onSubmit={submit} noValidate>
        <label className="full">Your name
          <input ref={nameRef} name="name" autoComplete="name" required value={form.name} onChange={set('name')} />
        </label>
        <label>Trip
          <select name="trip" value={trip} onChange={(e) => setTrip(e.target.value)}>
            {PACKAGES.map((x) => <option key={x.id} value={x.id}>{x.k}, {x.t}</option>)}
            <option value="other">Something else</option>
          </select>
        </label>
        <label>Group size
          <input name="group" type="number" min="1" inputMode="numeric" value={form.group} onChange={set('group')} />
        </label>
        <label>From<input name="from" type="date" min={min} value={form.from} onChange={set('from')} /></label>
        <label>To<input name="to" type="date" min={form.from || min} value={form.to} onChange={set('to')} /></label>
        <button className="btn wa" type="submit">Send enquiry on WhatsApp</button>
        <p id="out" aria-live="polite">
          {result?.error}
          {result?.url && <>Your message is ready. <a href={result.url} target="_blank" rel="noopener">Open WhatsApp to send your enquiry →</a></>}
        </p>
      </form>
    </div></section>
  );
}
