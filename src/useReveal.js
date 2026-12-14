import { useEffect } from 'react';

// Elements that fade and rise into view as the visitor scrolls.
const SELECTOR = [
  '.band h2', '.band .intro', '.strip .wrap > div', '.svc article', '.season', '.snote',
  '.pk .tag', '.exp > div', '.vid', '.score', '.rv figure', '.gl', '.why > div', '.ig',
  '.faq details', '#contact .wrap > div', '#contact form',
].join(',');

export default function useReveal() {
  useEffect(() => {
    // Respect visitors who turned off animations in their device settings.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('motion');

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        el.classList.add('in');
        // Once revealed, hand the element back to its normal styles (so hover effects work).
        const delay = parseFloat(getComputedStyle(el).getPropertyValue('--i') || 0) * 90;
        setTimeout(() => el.classList.remove('reveal', 'in'), 800 + delay);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.dataset.rv) return;
        el.dataset.rv = '1';
        // Stagger siblings slightly so rows of cards cascade in.
        const i = Math.min([...el.parentElement.children].indexOf(el), 6);
        el.style.setProperty('--i', i);
        el.classList.add('reveal');
        io.observe(el);
      });
    };

    scan();
    // New cards (e.g. after changing the package filter) get the same treatment.
    const mo = new MutationObserver(scan);
    mo.observe(document.querySelector('main'), { childList: true, subtree: true });

    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}
