// Google Analytics 4 for timetopack.in.
// Only runs on the live domain, so local testing never counts as real visitors.
// Add ?ga_debug=1 to any URL (even localhost) to switch it on in GA "DebugView" for testing.
export const GA_ID = 'G-GW5S7DF1PX';

const LIVE_HOSTS = ['timetopack.in', 'www.timetopack.in'];

export function initAnalytics() {
  if (typeof window === 'undefined' || window.gtag) return;
  const debug = new URLSearchParams(location.search).has('ga_debug');
  if (!LIVE_HOSTS.includes(location.hostname) && !debug) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, debug ? { debug_mode: true } : {});

  // Download Google's script only after the page has loaded and the browser is idle,
  // so it never slows the first view. Anything tracked before then waits in dataLayer
  // and is sent as soon as the script arrives, so no visit or click is lost.
  const load = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(s);
  };
  const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1500));
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });

  // One listener for every important click on the page.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const section = a.closest('section[id], header, footer');
    const where = section ? (section.id || section.tagName.toLowerCase()) : 'page';
    const label = (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 80);

    if (href.includes('wa.me')) {
      const rental = a.closest('.rent article')?.querySelector('h4')?.textContent;
      track('whatsapp_click', { section: where, label, ...(rental && { item: rental }) });
    } else if (href.startsWith('tel:')) {
      track('phone_click', { section: where, number: href.slice(4) });
    } else if (a.closest('.pk .tag') && href === '#contact') {
      const tag = a.closest('.tag');
      track('book_package_click', { package: `${tag.querySelector('.k')?.textContent || ''} ${tag.querySelector('h3')?.textContent || ''}`.trim() });
    } else if (href.includes('instagram.com')) {
      track('instagram_click', { section: where });
    } else if (href.includes('maps.app.goo.gl') || href.includes('google.com/maps')) {
      track('maps_click', { section: where, label });
    }
  }, { capture: true });
}

// Safe to call anywhere: does nothing when analytics is off.
export function track(name, params = {}) {
  if (window.gtag) window.gtag('event', name, params);
}
