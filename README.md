# Time To Pack — Website

The official website for **Time To Pack**, a Pondicherry-based travel company running affordable group trips with premium experiences: stays, bike or car, mangrove boating and trip photography, plus domestic and international tours (Kerala, Andaman and beyond).

> *Pack your bag. We've planned the rest.*

**Live site: [https://timetopack.in](https://timetopack.in)**

[![Live site](https://img.shields.io/badge/live-timetopack.in-3f9c8f)](https://timetopack.in) [![PageSpeed mobile](https://img.shields.io/badge/PageSpeed_mobile-100%20%7C%20100%20%7C%20100%20%7C%20100-0cce6b)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftimetopack.in%2F&form_factor=mobile)

It is a single-page site built with **React 19** and **Vite 8**. It has no backend: enquiries go straight to WhatsApp with the trip details already typed in.

---

## Features

- **Hero photo slider**: full-banner trip photos that crossfade with a slow zoom every 5 seconds, with dots, arrows, pause/play and swipe on phones (pauses on hover), plus the Google rating badge and WhatsApp call to action
- **Our services** (header link "Our services"): what we do (Pondicherry sightseeing, domestic & international tours, flights/hotels/activities, group trips), plus:
  - **Rentals & activities** price cards: bike (from ₹500/day), car (from ₹350/hour), van (from ₹5,000/day), photoshoot (₹1,500/hour), mangrove boating (from ₹400/ride), kayaking (from ₹700/ride), pottery (from ₹200/session), each with a short description and a "Book on WhatsApp" button that opens a ready-typed message
  - an animated **How it works** strip (Tell us your plan → We sort everything → Just pack and go)
- **Packages** shown as luggage-tag cards, with:
  - a filter: All / Pondicherry / Tours
  - a season switch: Regular days / Christmas & New Year (peak prices, ribbon and extras)
  - a "Book this" button that pre-selects the trip in the enquiry form
- **Experiences**: mangrove boating, kayaking, Auroville, White Town walks, photography
- **Photo gallery** and **Instagram reels** carousels (arrow buttons, swipe or keyboard ←/→)
- **Google reviews** (4.9 ★, 45 reviews): six 5-star reviews shown with each reviewer's real Google profile photo for trust, plus a link to all reviews
- **Why Time To Pack**, **FAQ** (expandable) and **Contact** with phone numbers, address and map link
- **WhatsApp enquiry form**: builds a ready-to-send message with name, trip, season, group size and dates
- **Mobile menu**: a ☰ button on phones opens the header links (closes on tap, Escape or tapping outside)
- **Always light colours**: the site keeps its light cream theme even when the visitor's device is in dark mode (`data-theme="light"` on `<html>` in `index.html`; remove it to follow the device setting again)
- **Readable text**: all text meets WCAG AA contrast
- **Animations**: page text rises in on load, sections and cards fade up as you scroll (text already on screen never fades out, and nothing is left hidden after fast scrolling or jump links), cards and buttons lift on hover, and the header WhatsApp button pulses softly
- Responsive from mobile to desktop, keyboard accessible, and respects reduced-motion settings (no slider autoplay or motion for visitors who turn animations off)
- Favicons for browser tabs, iPhone and Android home screens
- **Link previews**: sharing `https://timetopack.in` on WhatsApp, Facebook, Instagram or X shows a large photo card with the title and description (see [Link preview](#link-preview-whatsapp--social-sharing))
- Section links work directly, e.g. `yoursite.com/#packages`
- **SEO and speed**: the build pre-renders the full page HTML (`src/entry-server.jsx` + `prerender.mjs`), so Google and link previews see all the text before JavaScript runs; WebP photos with small phone versions; fonts that don't block the first paint; keyword-focused title, description and headings; Google Analytics loads only after the page. Google PageSpeed (mobile): **100 / 100 / 100 / 100** (see [PageSpeed results](#pagespeed-results))
- **Visitor tracking** with Google Analytics 4 (see [Analytics](#analytics))

---

## PageSpeed results

Google PageSpeed Insights, **mobile**, live site `https://timetopack.in` (15 Dec 2026, Lighthouse 13.8, emulated Moto G Power on slow 4G):

| Performance | Accessibility | Best Practices | SEO |
|:---:|:---:|:---:|:---:|
| **100** | **100** | **100** | **100** |

| Metric | Result | Google's "good" limit |
|---|---|---|
| First Contentful Paint | 1.0 s | under 1.8 s |
| Largest Contentful Paint | 1.6 s | under 2.5 s |
| Total Blocking Time | 20 ms | under 200 ms |
| Cumulative Layout Shift | 0 | under 0.1 |
| Speed Index | 2.1 s | under 3.4 s |

Before the SEO and speed work (same day) the mobile scores were Performance 82, Accessibility 97, Best Practices 100, SEO 100, with Largest Contentful Paint at 4.5 s.

What made the difference: pre-rendered page HTML, WebP photos with 800 px phone versions, only the first banner photo loading with the page, non-blocking fonts, a small WebP logo, Google Analytics loading after the page, and larger tap targets for the slideshow dots.

Re-test any time at [pagespeed.web.dev](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftimetopack.in%2F&form_factor=mobile). Scores vary by a few points between runs; run it two or three times.

---

## Business details used on the site

| | |
|---|---|
| WhatsApp / Phone | +91 91504 03608 |
| Phone | +91 63818 52867 |
| Address | 77 Mariamman Koil Street, Gundu Salai Rd, Karamanikuppam, Puducherry 605005 |
| Hours | Open 24 hours |
| Instagram | [@time_to_pack_](https://www.instagram.com/time_to_pack_/) |
| Google Maps | [Time To Pack](https://maps.app.goo.gl/UYXfHyNgR6NX84L86) |

All of these are set in `src/data.js`. Change them there and they update everywhere on the site.

---

## Project structure

```
timetopack-react/
├── index.html              Page shell: title, SEO and social tags, fonts, favicons
├── prerender.mjs           Build step: puts the pre-rendered page HTML into dist/index.html
├── vite.config.js          Vite config (base './' so the build works on any host or folder)
├── netlify.toml            Netlify build settings
├── vercel.json             Vercel build settings
├── public/                 Copied as-is into the build
│   ├── img/                All photos, video covers and logo.png
│   ├── robots.txt, sitemap.xml  For Google Search
│   ├── og-image.jpg        Link preview image for WhatsApp / social sharing (1200×630)
│   ├── favicon.ico         Browser tab icon (16/32/48 px)
│   ├── favicon-32.png
│   ├── apple-touch-icon.png  iPhone home-screen icon
│   ├── icon-192.png, icon-512.png  Android / Chrome icons
│   └── site.webmanifest
└── src/
    ├── main.jsx            App entry point (attaches to the pre-rendered HTML)
    ├── entry-server.jsx    Renders the page to HTML at build time (SEO)
    ├── analytics.js        Google Analytics and click tracking
    ├── App.jsx             Page layout; shares the chosen season and trip between Packages and Contact
    ├── data.js             ALL SITE CONTENT (packages, prices, reviews, FAQ, photos, contacts)
    ├── styles.css          All styles (brand colours at the top in :root)
    ├── useCarousel.js      Scroll helper for the gallery and video carousels
    ├── useReveal.js        Scroll-reveal animations for headings and cards
    └── components/
        ├── Nav.jsx         Sticky header with logo, links, WhatsApp button and mobile menu
        ├── Hero.jsx        Top banner with the photo slider
        ├── Strip.jsx       Highlights bar (rating, price, vehicle, destinations)
        ├── Services.jsx    Our services, Rentals & activities price cards, How it works
        ├── Packages.jsx    Package cards, filter and season switch
        ├── Experiences.jsx Photo tiles of activities
        ├── Gallery.jsx     Trip photo carousel
        ├── Videos.jsx      Instagram reels carousel
        ├── Arrows.jsx      Previous/next buttons used by both carousels
        ├── Reviews.jsx     Google reviews
        ├── Why.jsx         Reasons to book + Instagram banner
        ├── Faq.jsx         Questions and answers
        ├── Contact.jsx     Contact details and WhatsApp enquiry form
        └── Footer.jsx
```

---

## Getting started

Requires [Node.js](https://nodejs.org) 18 or newer.

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). The page reloads automatically when you save a change.

| Command | What it does |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Build the live website into `dist/` |
| `npm run preview` | Preview the built `dist/` locally (http://localhost:4173) |

---

## Updating content

Almost every change is made in **`src/data.js`**. No layout code needs touching.

### Packages and prices

Each package looks like this:

```js
{ id: 'pb2', f: 'pondy', k: 'Pondicherry · Bike', t: '2 days / 1 night',
  reg: null, peak: 3999,
  inc: ['Room stay & breakfast', 'Bike for the trip', 'Mangrove boating'],
  xp: 'Free photography & pub entry' }
```

| Field | Meaning |
|---|---|
| `id` | Unique short code (used by the enquiry form) |
| `f` | Filter group: `'pondy'` or `'tour'` |
| `k` | Small label above the title |
| `t` | Title (duration) |
| `reg` | Regular-day price per person, or `null` to show "Ask for price" |
| `peak` | Christmas & New Year price per person, or `null` |
| `from` | `true` to show "from" before the price |
| `inc` | What's included (bullet list) |
| `xp` | Extra item shown only in the Christmas & New Year view |

The text under the season switch is in `SEASON_NOTE`.

### Photos and videos

1. Put the image in `public/img/`, saved as **WebP** (free converter: squoosh.app, quality about 75). Keep it under 200 KB. JPG also works, just slower to load.
2. Add or edit an entry in `HERO_SLIDES` (banner slider), `GALLERY`, `EXPERIENCES` or `VIDEOS` in `src/data.js`, for example `img: 'img/newphoto.webp'`.
3. Always fill in `alt` with a short description of the photo, for accessibility and Google.

Banner slider photos should be **wide (landscape)**, about 1600–1800 px across; tall photos look blurry and cropped when stretched across the banner. Each slide's `pos` (e.g. `'center 60%'`) controls which part of the photo stays in view when cropped. For a `.webp` banner photo, also add an **800 px wide copy** named with `-800` (e.g. `newphoto.webp` + `newphoto-800.webp`); phones load that smaller file. The original JPGs are kept in `public/img/` as masters.

Video cards link to Instagram. Use the reel's URL and a portrait (9:16) cover image.

### Services, rentals and activity prices

Edit `SERVICES`, `RENTALS` and `HOW_IT_WORKS` in `src/data.js`. Each rental card has `t` (title), `price` (in ₹), `from` (true shows "from"), `unit` (e.g. `/ day`), `d` (short description) and `icon` (bike, car, van, camera, boat, kayak or pottery).

### Reviews, FAQ, highlights

Edit `REVIEWS`, `FAQ`, `HIGHLIGHTS` and `WHY` in `src/data.js`. Each review can have a `photo`: the reviewer's Google profile picture link (on Google Maps, right-click their photo and choose *Copy image address*, then change the ending such as `=w36-h36-…` to `=s96-c` for a sharp image). Without a `photo`, or if Google removes it, the card shows a coloured initial instead. The rating and review count (4.9 ★, 45 reviews) appear in three places; update all of them together: the first item of `HIGHLIGHTS` in `src/data.js`, the badge in `src/components/Hero.jsx`, and the score in `src/components/Reviews.jsx`.

### Analytics

Google Analytics 4 (Measurement ID `G-GW5S7DF1PX`, set in `src/analytics.js`) runs only on `timetopack.in`, so local testing is never counted. Google's script is downloaded only after the page has finished loading, so it never slows the first view; anything tracked before then is queued and still sent. Add `?ga_debug=1` to any URL to test it in GA's **Admin → DebugView**.

Besides page views, scrolls and outbound clicks (GA "Enhanced measurement"), the site sends these events:

| Event | When |
|---|---|
| `whatsapp_click` | Any WhatsApp button (with the section, and the rental name for rental cards) |
| `phone_click` | A phone number is tapped |
| `book_package_click` | "Book this" on a package |
| `generate_lead` | The enquiry form is sent (trip, season and group size only; never the visitor's name) |
| `instagram_click`, `maps_click` | Instagram or Google Maps links |

To change the ID, edit `GA_ID` in `src/analytics.js`.

### Google Search Console

`timetopack.in` is verified in Google Search Console (Domain property, Time To Pack Google account) with a `google-site-verification` TXT record in Netlify DNS. **Never delete that TXT record.** `public/sitemap.xml` and `public/robots.txt` tell Google what to index; update `<lastmod>` in the sitemap after big content changes.

`index.html` also has a **business details block for Google** (JSON-LD structured data: site name, logo, address, phones, hours, Instagram and Maps links). If the phone, address or Instagram changes, update it there as well as in `src/data.js`. Test it at https://search.google.com/test/rich-results.

### Colours and fonts

Brand colours are CSS variables at the top of `src/styles.css`: `--teal`, `--navy`, `--sun` (yellow) and `--coral`. Fonts are Poppins (headings), Nunito Sans (body) and Kaushan Script (accent line), loaded from Google Fonts in `index.html`.

### Favicon

To change the icon, replace the files in `public/` (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) with new square images of the same sizes.

### Link preview (WhatsApp & social sharing)

When someone shares `https://timetopack.in`, WhatsApp, Facebook, Instagram and X show a preview card. It is set by the `og:` and `twitter:` tags in `index.html`.

| | |
|---|---|
| Image | `public/og-image.jpg`, served at `https://timetopack.in/og-image.jpg` (the beach group photo at sunset) |
| Image size | **1200 × 630 px** JPEG, about 126 KB |
| Title | Time To Pack \| Pack your bag. We've planned the rest. |
| Description | Affordable trips with premium experiences: stays, vehicle, mangrove boating and photos, sorted for your group. |

**To change the preview image:**
1. Make a new photo exactly **1200 × 630 px** (landscape), saved as JPEG **under 300 KB**. Keep people and important details near the centre, because WhatsApp sometimes crops it to a square thumbnail.
2. Replace `public/og-image.jpg` with it (same file name), then commit and push.

**Rules that keep the preview working:**
- Image addresses in the tags must be **full `https://` URLs** (`https://timetopack.in/og-image.jpg`), not short paths like `img/hero.jpg`. WhatsApp shows no image for short paths.
- If you change the title or description, update both the `og:` and `twitter:` versions in `index.html`.

**Seeing a new preview:** WhatsApp remembers previews of links it has already seen, so old chats keep the old card. To test a change, share `https://timetopack.in/?v=2` (change the number each time) in a new chat. Normal links pick up the new image within a day or so. To check how the page looks to Facebook and Instagram, paste the link into Meta's [Sharing Debugger](https://developers.facebook.com/tools/debug/) and click **Scrape Again**.

---

## Hosting (current live setup)

| | |
|---|---|
| Live site | [https://timetopack.in](https://timetopack.in) (`www.timetopack.in` and `http://` redirect here) |
| Hosting | Netlify (free plan), auto-deploys from the GitHub `main` branch |
| Netlify address | [timetopack98.netlify.app](https://timetopack98.netlify.app) |
| Domain | `timetopack.in`, registered at GoDaddy (renews Dec 2027 at ₹899 + GST; keep auto-renew on) |
| DNS | Netlify DNS: GoDaddy's nameservers are set to `dns1–dns4.p06.nsone.net`. Add any new DNS records (e.g. for business email) in **Netlify**, not GoDaddy |
| HTTPS | Free Let's Encrypt certificate from Netlify, renewed automatically |

**To publish a change:** commit and push to `main`. Netlify rebuilds and the live site updates in about a minute.

**"Powered by Netlify" badge:** Netlify adds this badge to sites on its free plan; it is not part of this code. Turn it off in Netlify under **Project configuration → General → "Powered by Netlify" badge**. If that switch is locked, it needs a paid Netlify plan.

---

## Deploying elsewhere

Build the site first:

```
npm run build
```

This creates the `dist/` folder, a complete static website. Choose one host:

### Netlify (easiest, free)
- **Drag and drop:** at app.netlify.com choose *Add new site → Deploy manually* and drop in the `dist` folder.
- **From GitHub:** connect the repository. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`dist`). Every push redeploys automatically.

### Vercel (free)
Import the GitHub repository at vercel.com/new. `vercel.json` already contains the settings.

### Existing web hosting (cPanel, Hostinger, GoDaddy, etc.)
Upload everything **inside** `dist/` (not the folder itself) to `public_html` using the File Manager or FTP.

### GitHub Pages
Push the repository, then publish the contents of `dist/` with a GitHub Pages Action or the `gh-pages` package. The relative `base: './'` setting means it works from a sub-path too.

### Custom domain
In your host's dashboard, add your domain (e.g. `timetopack.in`), then update the DNS records at your domain registrar as the host instructs. HTTPS is free and automatic on Netlify, Vercel and GitHub Pages.

> After deploying an update, visitors may need a hard refresh (Ctrl+F5) to see a new favicon, as browsers cache icons for a long time.

---

## Tech stack

- [React 19](https://react.dev)
- [Vite 8](https://vite.dev) with `@vitejs/plugin-react`
- Plain CSS (no framework), Google Fonts
- No backend or database; enquiries go through WhatsApp click-to-chat (`wa.me`) links

---

© Time To Pack · Affordable trips, premium experiences · Pondicherry · Kerala · Andaman · and beyond
