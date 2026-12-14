import { useEffect } from 'react';

// Elements that fade and rise into view as the visitor scrolls.
const SELECTOR = [
  '.band h2', '.band .intro', '.strip .wrap > div', '.svc article', '.steps li', '.sub-h', '.rent article', '.season', '.snote',
  '.pk .tag', '.exp > div', '.vid', '.score', '.rv figure', '.gl', '.why > div', '.ig',
  '.faq details', '#contact .wrap > div', '#contact form',
].join(',');

const onScreen = (el) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
};

export default function useReveal() {
  useEffect(() => {
    // Respect visitors who turned off animations in their device settings.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const root = document.documentElement;
    root.classList.add('motion');
    const handled = new WeakSet(); // per run, so a re-run (React dev mode) starts clean
    const timers = new Set();

    const pending = new Set();
    const reveal = (el) => {
      if (!pending.delete(el)) return;
      io.unobserve(el);
      el.classList.add('in');
      // Once revealed, hand the element back to its normal styles (so hover effects work).
      const delay = parseFloat(el.style.getPropertyValue('--i') || 0) * 90;
      const t = setTimeout(() => { el.classList.remove('reveal', 'in'); timers.delete(t); }, 800 + delay);
      timers.add(t);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) reveal(e.target); });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    // Safety net for fast scrolling / jump links: anything already scrolled past is revealed too,
    // so no section is ever left blank.
    let ticking = false;
    const sweep = () => {
      ticking = false;
      const limit = window.innerHeight * 0.92;
      pending.forEach((el) => { if (el.getBoundingClientRect().top < limit) reveal(el); });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(sweep); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // initial = first pass on page load: anything already on screen stays visible (never fades out).
    const scan = (initial) => {
      const fresh = [];
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (handled.has(el)) return;
        handled.add(el);
        if (initial && onScreen(el)) return;
        // Stagger siblings slightly so rows of cards cascade in.
        el.style.setProperty('--i', Math.min([...el.parentElement.children].indexOf(el), 6));
        el.classList.add('reveal', 'reveal-init'); // reveal-init: hide instantly, no fade-out
        fresh.push(el);
      });
      if (!fresh.length) return;
      void document.body.offsetHeight; // apply the hidden state now, with no fade-out
      fresh.forEach((el) => { el.classList.remove('reveal-init'); pending.add(el); io.observe(el); });
      onScroll();
    };

    scan(true);
    // New cards (e.g. after changing the package filter) animate in too.
    const mo = new MutationObserver(() => scan(false));
    mo.observe(document.querySelector('main'), { childList: true, subtree: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io.disconnect();
      mo.disconnect();
      timers.forEach(clearTimeout);
      // Leave every element fully visible if this effect is torn down.
      document.querySelectorAll('.reveal').forEach((el) => el.classList.remove('reveal', 'in', 'reveal-init'));
      root.classList.remove('motion');
    };
  }, []);
}
