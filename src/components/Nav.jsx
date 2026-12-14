import { WHATSAPP } from '../data.js';

const LINKS = [['packages', 'Packages'], ['experiences', 'Experiences'], ['reviews', 'Reviews'], ['faq', 'FAQ'], ['contact', 'Contact']];

export default function Nav() {
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Time To Pack! I'd like to plan a trip.")}`;
  return (
    <header className="nav"><div className="wrap">
      <a className="logo" href="#top" aria-label="Time To Pack home">
        <img src="img/logo.png" alt="Time To Pack" width="440" height="224" />
      </a>
      <nav className="links" aria-label="Main">
        {LINKS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <a className="btn wa" href={wa} target="_blank" rel="noopener">WhatsApp us</a>
    </div></header>
  );
}
