import { useEffect, useRef, useState } from 'react';
import { WHATSAPP } from '../data.js';

const LINKS = [['services', 'Our services'], ['packages', 'Packages'], ['experiences', 'Experiences'], ['reviews', 'Reviews'], ['faq', 'FAQ'], ['contact', 'Contact']];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const headerRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // Close the mobile menu on Escape, on a tap outside the header, or when the screen gets wide.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); } };
    const onDown = (e) => { if (!headerRef.current?.contains(e.target)) setOpen(false); };
    const wide = window.matchMedia('(min-width: 761px)');
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Time To Pack! I'd like to plan a trip.")}`;
  return (
    <header ref={headerRef} className={`nav${scrolled ? ' scrolled' : ''}${open ? ' menu-open' : ''}`}><div className="wrap">
      <a className="logo" href="#top" aria-label="Time To Pack home">
        <img src="img/logo-220.webp" alt="Time To Pack" width="440" height="224" />
      </a>
      <button
        ref={btnRef}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="main-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(!open)}
      >
        <span /><span /><span />
      </button>
      <nav className="links" id="main-menu" aria-label="Main">
        {LINKS.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="btn wa" href={wa} target="_blank" rel="noopener">WhatsApp us</a>
    </div></header>
  );
}
