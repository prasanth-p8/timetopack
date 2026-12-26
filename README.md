# Time To Pack — Website

The official website for **Time To Pack**, a Pondicherry-based travel company running affordable group trips with premium experiences: stays, bike or car, mangrove boating and trip photography, plus bike, car and van rentals, activities, and domestic and international tours (Kerala, Andaman and beyond).

> *Pack your bag. We've planned the rest.*

**Live site: [https://timetopack.in](https://timetopack.in)**

[![Live site](https://img.shields.io/badge/live-timetopack.in-3f9c8f)](https://timetopack.in) [![PageSpeed mobile](https://img.shields.io/badge/PageSpeed_mobile-100%20%7C%20100%20%7C%20100%20%7C%20100-0cce6b)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftimetopack.in%2F&form_factor=mobile)

A single-page website built with **React 19** and **Vite 8**, pre-rendered to plain HTML at build time for search engines and speed. There is no backend: every enquiry opens WhatsApp with the trip details already typed in.

---

## Contents

- [At a glance](#at-a-glance)
- [What's on the page](#whats-on-the-page)
- [Features](#features)
- [PageSpeed results](#pagespeed-results)
- [Business details used on the site](#business-details-used-on-the-site)
- [Online accounts and tools](#online-accounts-and-tools)
- [How the site works](#how-the-site-works)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Updating content](#updating-content)
- [SEO, analytics and Google Search](#seo-analytics-and-google-search)
- [Link preview (WhatsApp & social sharing)](#link-preview-whatsapp--social-sharing)
- [Hosting (current live setup)](#hosting-current-live-setup)
- [Publishing a change](#publishing-a-change)
- [Deploying elsewhere](#deploying-elsewhere)
- [Maintenance checklist](#maintenance-checklist)
- [Troubleshooting](#troubleshooting)
- [Tech stack](#tech-stack)
- [Project history](#project-history)

---

## At a glance

| | |
|---|---|
| Live site | [https://timetopack.in](https://timetopack.in) |
| Repository | [github.com/prasanth-p8/timetopack](https://github.com/prasanth-p8/timetopack) (branch `main`) |
| Hosting | Netlify (free plan), auto-deploys on every push to `main` |
| Domain | `timetopack.in` (GoDaddy), DNS on Netlify |
| Built with | React 19, Vite 8, plain CSS |
| Enquiries | WhatsApp click-to-chat (`wa.me`), no server or database |
| Analytics | Google Analytics 4 + Google Search Console |
| PageSpeed (mobile) | 100 / 100 / 100 / 100 |

---

## What's on the page

Top to bottom, with the link you can share to jump straight to each part:

| # | Section | Link | Component |
|---|---|---|---|
| 1 | Header: logo, menu, WhatsApp button (☰ menu on phones) | | `Nav.jsx` |
| 2 | Banner: "Pondicherry tour packages & group trips", slogan, photo slider, 4.9 ★ badge | `#top` | `Hero.jsx` |
| 3 | Highlights bar: rating, price, vehicle, destinations | | `Strip.jsx` |
| 4 | Our services, Rentals & activities price cards, How it works | `#services`, `#rentals` | `Services.jsx` |
| 5 | Tour packages: filter, luggage-tag cards | `#packages` | `Packages.jsx` |
| 6 | Things to do in Pondicherry with us | `#experiences` | `Experiences.jsx` |
| 7 | Trip photo gallery | | `Gallery.jsx` |
| 8 | Instagram reels | | `Videos.jsx` |
| 9 | Google reviews with reviewer photos | `#reviews` | `Reviews.jsx` |
| 10 | Why groups book Time To Pack + Instagram banner | | `Why.jsx` |
| 11 | FAQ ("Good to know") | `#faq` | `Faq.jsx` |
| 12 | Contact details + WhatsApp enquiry form ("Ready to pack?") | `#contact` | `Contact.jsx` |
| 13 | Footer | | `Footer.jsx` |

Example: `https://timetopack.in/#packages` opens the page at the packages.

---

## Features

### For visitors
- **Banner photo slider**: five trip photos that crossfade with a slow zoom every 5 seconds; dots, arrows, pause/play and swipe on phones; pauses on hover or when the tab is hidden
- **Our services**: Pondicherry sightseeing, domestic & international tours, flights/hotels/activities, group and celebration trips
- **Rentals & activities** price cards, each with a short description and a **Book on WhatsApp** button that opens a ready-typed message:

  | Item | Price |
  |---|---|
  | Bike rental | from ₹500 / day |
  | Car rental | from ₹350 / hour |
  | Van rental | from ₹5,000 / day |
  | Photoshoot | ₹1,500 / hour |
  | Mangrove boating | from ₹400 / ride |
  | Kayaking | from ₹700 / ride |
  | Pottery | from ₹200 / session |

- **How it works** strip: Tell us your plan → We sort everything → Just pack and go (cards rise in, numbers pop in)
- **Tour packages** as luggage-tag cards, with a filter (All / Pondicherry / Tours) and a **Book this** button that pre-selects the trip in the enquiry form
- **Photo gallery** and **Instagram reels** carousels (arrow buttons, swipe or keyboard ←/→)
- **Google reviews** (4.9 ★, 45 reviews): six 5-star reviews with each reviewer's real Google profile photo, plus a link to all reviews
- **WhatsApp enquiry form**: builds a message with name, trip, group size and dates; the earliest selectable date is today
- **Mobile menu**: ☰ button on phones; closes on tapping a link, pressing Escape or tapping outside

### Design
- Brand teal, navy, sunny yellow and coral on a warm cream background; Poppins, Nunito Sans and Kaushan Script fonts
- **Always light colours**, even when the visitor's device is in dark mode (`data-theme="light"` on `<html>` in `index.html`; remove it to follow the device setting)
- All text meets **WCAG AA** contrast in every section
- **Animations**: banner text rises in on load; sections and cards fade up as you scroll (text already on screen never fades out, and nothing is left hidden after fast scrolling or jump links); cards and buttons lift on hover; **3D effects** (see below); the header WhatsApp button pulses softly
- **3D effects** (plain CSS, no extra packages): banner photos swing in with depth, cards flip up as you scroll, cards tilt towards the mouse with a soft light (`useTilt.js`), and the photo gallery is a perspective strip (`useCoverflow.js`). Adapted from 21st.dev's [Optimized Tilt Card](https://21st.dev/@sh20raj/components/optimized-tilt-card) and [Perspective Gallery](https://21st.dev/@sarmaasis/components/perspective-gallery)
- Responsive from small phones to large screens; keyboard accessible; respects "reduce motion" settings (no slider autoplay or movement)
- Favicons for browser tabs, iPhone and Android home screens

### Search, speed and tracking
- **Pre-rendered HTML**: the full page text is in the HTML file, so Google, Bing and link previews read it without running JavaScript
- **Keyword-focused** title, description and headings (Pondicherry tour packages, group trips, rentals, things to do)
- **Business details for Google** (structured data): name, logo, address, phones, hours, Instagram and Maps
- **Sitemap and robots.txt**, submitted to Google Search Console
- **Fast loading**: WebP photos with small phone versions, only the first banner photo loads with the page, non-blocking fonts, a small WebP logo, Google Analytics loading after the page
- **Link previews**: sharing the site on WhatsApp, Facebook, Instagram or X shows a large photo card
- **Google Analytics 4** with tracking of WhatsApp, phone, booking, form, Instagram and Maps clicks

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
| WhatsApp / Phone | +91 91504 03608 (WhatsApp enquiries go here) |
| Phone | +91 63818 52867 |
| Address | 77 Mariamman Koil Street, Gundu Salai Rd, Karamanikuppam, Puducherry 605005 |
| Hours | Open 24 hours |
| Instagram | [@time_to_pack_](https://www.instagram.com/time_to_pack_/) |
| Google Maps | [Time To Pack](https://maps.app.goo.gl/UYXfHyNgR6NX84L86) |

Both phone numbers are main numbers. All of these are set in `src/data.js` and update everywhere on the page. The phones, address, Instagram and Maps link are **also** in the business details block in `index.html`: change both places.

---

## Online accounts and tools

| Tool | What it's for | Account / where |
|---|---|---|
| GitHub | The code | [prasanth-p8/timetopack](https://github.com/prasanth-p8/timetopack) |
| Netlify | Hosting, deploys, DNS, HTTPS | app.netlify.com → project `timetopack98` |
| GoDaddy | Domain registration (`timetopack.in`) | Nameservers point to Netlify |
| Google Business Profile | Maps listing, reviews; website link set to `https://timetopack.in` | Time To Pack Google account |
| Google Analytics 4 | Visitors and enquiry clicks (property `timetopack.in`, ID `G-GW5S7DF1PX`) | Time To Pack Google account |
| Google Search Console | Google search appearance, sitemap, indexing (Domain property `timetopack.in`) | Time To Pack Google account |

Search Console is linked to Google Analytics, and the Search Console reports are published in Analytics (**Reports → Search Console**). Add a second person as admin in each Google tool as a backup (Analytics: **Admin → Account access management**; Search Console: **Settings → Users and permissions**).

The Analytics account also contains an unrelated property, `time-to-pack-crm` (from Firebase). Make sure **timetopack.in** is selected at the top when checking website reports.

---

## How the site works

**Content is data.** Nearly all text, prices, photos and links live in `src/data.js`. Components in `src/components/` only lay them out.

**Build (`npm run build`)** runs three steps:
1. `vite build` bundles the site into `dist/`.
2. `vite build --ssr src/entry-server.jsx` builds a version of the app that can run in Node.
3. `node prerender.mjs` renders the page to HTML and writes it into `dist/index.html`, so the file contains the full page text.

**In the browser**, `src/main.jsx` attaches React to that HTML (hydration) instead of drawing the page from scratch. During `npm run dev` there is no pre-rendered HTML, so it draws the page normally. Anything that depends on the visitor's device (today's date in the form, the "reduce motion" setting, loading the other banner photos) runs after the page loads, so the pre-rendered HTML and the browser always match.

**Enquiries**: buttons are `https://wa.me/919150403608?text=…` links. The enquiry form only builds the message; the visitor sends it from WhatsApp. Nothing is stored anywhere.

**Shared state**: `App.jsx` keeps the chosen trip, so "Book this" on a package carries through to the enquiry form.

**Scroll animations** (`src/useReveal.js`): items below the fold are hidden instantly when the page loads and fade up when scrolled to; items already on screen are never hidden; a scroll check reveals anything passed over during fast scrolling.

---

## Project structure

```
timetopack-react/
├── index.html              Page shell: title, description, link-preview tags, favicons,
│                           fonts, business details for Google (JSON-LD), light theme
├── prerender.mjs           Build step: puts the pre-rendered page HTML into dist/index.html
├── vite.config.js          Vite config (base './' so the build works on any host or folder)
├── netlify.toml            Netlify build settings and caching headers
├── vercel.json             Vercel build settings
├── package.json            Scripts and dependencies
├── public/                 Copied as-is into the build
│   ├── img/                Photos: .webp (used by the site), -800.webp (banner phone
│   │                       versions), .jpg originals (masters), logo.png, logo-220.webp
│   ├── og-image.jpg        Link preview image (1200×630)
│   ├── robots.txt          Lets search engines crawl everything; points to the sitemap
│   ├── sitemap.xml         Page list for Google Search Console
│   ├── favicon.ico         Browser tab icon (16/32/48 px)
│   ├── favicon-32.png
│   ├── apple-touch-icon.png  iPhone home-screen icon
│   ├── icon-192.png, icon-512.png  Android / Chrome icons
│   └── site.webmanifest
└── src/
    ├── main.jsx            Browser entry point (attaches to the pre-rendered HTML)
    ├── entry-server.jsx    Renders the page to HTML at build time
    ├── App.jsx             Page layout and order; shares the chosen trip between sections
    ├── data.js             ALL SITE CONTENT (contacts, slides, packages, services, rentals,
    │                       reviews, FAQ, photos, videos)
    ├── styles.css          All styles (brand colours and fonts at the top in :root)
    ├── analytics.js        Google Analytics and click tracking
    ├── useCarousel.js      Scroll helper for the gallery and video carousels
    ├── useReveal.js        Scroll-reveal animations
    ├── useTilt.js          3D card tilt that follows the mouse
    ├── useCoverflow.js     3D perspective for the photo gallery
    └── components/
        ├── Nav.jsx         Sticky header, links, WhatsApp button, mobile menu
        ├── Hero.jsx        Banner with keyword heading and photo slider
        ├── Strip.jsx       Highlights bar
        ├── Services.jsx    Our services, Rentals & activities, How it works
        ├── Packages.jsx    Package cards and filter
        ├── Experiences.jsx Activity photo tiles
        ├── Gallery.jsx     Trip photo carousel
        ├── Videos.jsx      Reels carousel and pop-up video player
        ├── Arrows.jsx      Previous/next buttons used by both carousels
        ├── Reviews.jsx     Google reviews with reviewer photos
        ├── Why.jsx         Reasons to book + Instagram banner
        ├── Faq.jsx         Questions and answers
        ├── Contact.jsx     Contact details and WhatsApp enquiry form
        └── Footer.jsx
```

---

## Getting started

Requires [Node.js](https://nodejs.org) **20.19 or newer** (or 22.12+), which Vite 8 needs.

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). The page reloads automatically when you save a change.

| Command | What it does |
|---|---|
| `npm run dev` | Start the local development server (http://localhost:5173) |
| `npm run build` | Build the live website into `dist/` (bundle + pre-render) |
| `npm run preview` | Preview the built `dist/` locally (http://localhost:4173), exactly as it will go live |

Check changes with `npm run build` and `npm run preview` before publishing: that is the version visitors get.

---

## Updating content

Almost every change is made in **`src/data.js`**. No layout code needs touching.

### Packages and prices

Each package looks like this:

```js
{ id: 'pb2', f: 'pondy', k: 'Pondicherry · Bike', t: '2 days / 1 night',
  price: null,
  inc: ['Room stay & breakfast', 'Bike for the trip', 'Mangrove boating'] }
```

| Field | Meaning |
|---|---|
| `id` | Unique short code (used by the enquiry form) |
| `f` | Filter group: `'pondy'` or `'tour'` |
| `k` | Small label above the title |
| `t` | Title (duration) |
| `price` | Price per person, or `null` to show "Ask for price" |
| `from` | `true` to show "from" before the price |
| `inc` | What's included (bullet list) |

The text above the package cards is in `PACKAGE_NOTE`.

### Services, rentals and activity prices

Edit `SERVICES`, `RENTALS` and `HOW_IT_WORKS`. Each rental card has:

| Field | Meaning |
|---|---|
| `t` | Title, e.g. `'Bike rental'` (also used in the WhatsApp message) |
| `price` | Price in ₹ (number) |
| `from` | `true` shows "from" before the price |
| `unit` | Text after the price, e.g. `'/ day'` |
| `d` | Short description |
| `icon` | `bike`, `car`, `van`, `camera`, `boat`, `kayak` or `pottery` |

### Photos and videos

1. Put the image in `public/img/`, saved as **WebP** (free converter: squoosh.app, quality about 75). Keep it under 200 KB. JPG also works, just slower to load.
2. Add or edit an entry in `HERO_SLIDES` (banner slider), `GALLERY`, `EXPERIENCES` or `VIDEOS`, for example `img: 'img/newphoto.webp'`.
3. Always fill in `alt` with a short description of the photo, for accessibility and Google.

Banner slider photos should be **wide (landscape)**, about 1600–1800 px across; tall photos look blurry and cropped. Each slide's `pos` (e.g. `'center 60%'`) controls which part stays in view when cropped. For a `.webp` banner photo, also add an **800 px wide copy** named with `-800` (e.g. `newphoto.webp` + `newphoto-800.webp`); phones load that smaller file. The original JPGs are kept in `public/img/` as masters.

Video cards play in a pop-up on the site. In `VIDEOS`, use the reel's Instagram URL (ending in `/`) and a portrait (9:16) cover image; the post must be public. Options:

- `video: 'video/pondy.mp4'`: play your own file (put it in `public/video/`, MP4, ideally under 10 MB) instead of Instagram's player.
- `linkOnly: true`: open Instagram instead. Used for landscape reels, which Instagram's player covers with a white bar; adding `video` overrides it.

### Reviews, FAQ, highlights

Edit `REVIEWS`, `FAQ`, `HIGHLIGHTS` and `WHY`.

Each review has `name`, `q` (the quote) and optionally `photo`: the reviewer's Google profile picture link. To get it, open the reviews on Google Maps, right-click the reviewer's photo, choose *Copy image address*, then change the ending (such as `=w36-h36-…`) to `=s96-c` for a sharp image. Without a `photo`, or if Google removes it, the card shows a coloured initial instead. Quotes should be the reviewer's own words; shorten with "…".

The rating and review count (4.9 ★, 45 reviews) appear in three places; update all of them together: the first item of `HIGHLIGHTS` in `src/data.js`, the badge in `src/components/Hero.jsx`, and the score in `src/components/Reviews.jsx`.

### Colours and fonts

Brand colours are CSS variables at the top of `src/styles.css`: `--teal`, `--navy`, `--sun` (yellow) and `--coral`, plus `--teal-ink` and `--teal-strong` (darker teals for readable text and buttons). Fonts are Poppins (headings), Nunito Sans (body) and Kaushan Script (accent line), loaded from Google Fonts in `index.html`.

### Favicon

To change the icon, replace the files in `public/` (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) with new square images of the same sizes.

---

## SEO, analytics and Google Search

### Search engine setup

| | |
|---|---|
| Title | Time To Pack \| Pondicherry Tour Packages & Group Trips |
| Description | Pondicherry tour packages under ₹2,999 with stay, bike or car, mangrove boating and photos. Bike, car and van rentals, group trips, Kerala and Andaman tours. |
| Main heading (H1) | Pondicherry tour packages & group trips: Pack your bag. We've planned the rest. |
| Canonical URL | `https://timetopack.in/` |
| Sitemap | [timetopack.in/sitemap.xml](https://timetopack.in/sitemap.xml), submitted in Search Console |
| Structured data | `WebSite` + `TravelAgency` (JSON-LD in `index.html`); passes Google's [Rich Results Test](https://search.google.com/test/rich-results) |

The title and description are in `index.html`; headings are in the components. Don't add a star rating to the structured data: Google doesn't allow businesses to mark up their own reviews. The stars show from the Google Business Profile.

### Google Search Console

`timetopack.in` is verified as a **Domain property** with a `google-site-verification` TXT record in **Netlify DNS**. **Never delete that TXT record**, or the site loses verification. After big content changes, update `<lastmod>` in `public/sitemap.xml`, publish, then in Search Console search `https://timetopack.in/` and click **Request indexing**.

### Google Analytics

Google Analytics 4 (Measurement ID `G-GW5S7DF1PX`, in `src/analytics.js`) runs only on `timetopack.in`, so local testing is never counted. Google's script is downloaded only after the page has finished loading, so it never slows the first view; anything tracked before then is queued and still sent. Add `?ga_debug=1` to any URL to see events live in GA's **Admin → DebugView**.

Besides page views, scrolls and outbound clicks (GA "Enhanced measurement"), the site sends these events:

| Event | When |
|---|---|
| `whatsapp_click` | Any WhatsApp button (with the section, and the rental name for rental cards) |
| `phone_click` | A phone number is tapped |
| `book_package_click` | "Book this" on a package (with the package name) |
| `generate_lead` | The enquiry form is sent (trip and group size only; never the visitor's name) |
| `video_play` | A trip video is opened in the pop-up player |
| `instagram_click`, `maps_click` | Instagram or Google Maps links |

In GA, mark `generate_lead` and `whatsapp_click` as **key events** (**Admin → Events**, star icon) so enquiries are counted as conversions. To change the ID, edit `GA_ID` in `src/analytics.js`.

---

## Link preview (WhatsApp & social sharing)

When someone shares `https://timetopack.in`, WhatsApp, Facebook, Instagram and X show a preview card, set by the `og:` and `twitter:` tags in `index.html`.

| | |
|---|---|
| Image | `public/og-image.jpg`, served at `https://timetopack.in/og-image.jpg` (the beach group photo at sunset) |
| Image size | **1200 × 630 px** JPEG, about 126 KB |
| Title | Time To Pack \| Pack your bag. We've planned the rest. |
| Description | Affordable trips with premium experiences: stays, vehicle, mangrove boating and photos, sorted for your group. |

**To change the preview image:**
1. Make a new photo exactly **1200 × 630 px** (landscape), saved as JPEG **under 300 KB**. Keep people and important details near the centre, because WhatsApp sometimes crops it to a square thumbnail.
2. Replace `public/og-image.jpg` with it (same file name), then publish.

**Rules that keep the preview working:**
- Image addresses in the tags must be **full `https://` URLs** (`https://timetopack.in/og-image.jpg`), not short paths. WhatsApp shows no image for short paths.
- If you change the title or description, update both the `og:` and `twitter:` versions.

**Seeing a new preview:** WhatsApp remembers previews of links it has already seen. To test a change, share `https://timetopack.in/?v=2` (change the number each time) in a new chat. Normal links pick up the new image within a day or so. For Facebook and Instagram, paste the link into Meta's [Sharing Debugger](https://developers.facebook.com/tools/debug/) and click **Scrape Again**.

---

## Hosting (current live setup)

| | |
|---|---|
| Live site | [https://timetopack.in](https://timetopack.in) (`www.timetopack.in` and `http://` redirect here) |
| Hosting | Netlify (free plan), auto-deploys from the GitHub `main` branch |
| Netlify address | [timetopack98.netlify.app](https://timetopack98.netlify.app) |
| Domain | `timetopack.in`, registered at GoDaddy (renews Dec 2027 at ₹899 + GST; keep auto-renew on) |
| DNS | Netlify DNS: GoDaddy's nameservers are set to `dns1–dns4.p06.nsone.net`. Add any new DNS records (e.g. business email) in **Netlify**, not GoDaddy |
| DNS records to keep | Netlify's site records, and the `google-site-verification` TXT record (Search Console) |
| HTTPS | Free Let's Encrypt certificate from Netlify, renewed automatically |
| Caching | Built files in `/assets/` are cached for a year (their names change on every build) |
| "Powered by Netlify" badge | Switched off (**Project configuration → General**) |

---

## Publishing a change

1. Make the change and check it with `npm run dev`.
2. Run `npm run build` and `npm run preview` to see the exact live version.
3. Commit and push to `main`:
   ```
   git add -A
   git commit -m "Describe the change"
   git push origin main
   ```
4. Netlify rebuilds and the live site updates in about a minute. If the old version still shows, press **Ctrl + Shift + R**.

---

## Deploying elsewhere

`npm run build` creates `dist/`, a complete static website (pre-rendered HTML, CSS, JS, images). It runs on any static host:

- **Netlify:** connect the GitHub repository; `netlify.toml` already sets the build command (`npm run build`) and publish folder (`dist`). Or drag and drop `dist/` under *Add new site → Deploy manually*.
- **Vercel:** import the repository at vercel.com/new; `vercel.json` has the settings.
- **cPanel / Hostinger / GoDaddy hosting:** upload everything **inside** `dist/` to `public_html`.
- **GitHub Pages:** publish the contents of `dist/` with a Pages Action or the `gh-pages` package. The relative `base: './'` setting means it also works from a sub-path.

If the site moves, update the full `https://timetopack.in` addresses in `index.html` (canonical, link-preview tags, business details), `public/robots.txt`, `public/sitemap.xml` and the host list in `src/analytics.js`.

---

## Maintenance checklist

| When | What |
|---|---|
| After every trip | Ask happy customers for a Google review |
| When prices change | `PACKAGES`, `PACKAGE_NOTE`, `RENTALS` and the "Under ₹2,999" highlight in `src/data.js`; the description in `index.html` if it mentions a price |
| When the review count changes | Update the three places listed under [Reviews](#reviews-faq-highlights) |
| Monthly | Google Analytics (visitors, enquiry clicks) and Search Console (**Performance → Queries**) |
| Every few months | Re-run [PageSpeed](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftimetopack.in%2F&form_factor=mobile) and the [Rich Results Test](https://search.google.com/test/rich-results) |
| Every December | Domain renewal at GoDaddy (auto-renew on) |
| If phones, address or Instagram change | `src/data.js` **and** the business details block in `index.html` |

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Live site still shows the old version | Hard refresh with **Ctrl + Shift + R**; check the deploy finished in Netlify → **Deploys** |
| Netlify deploy failed | Open the failed deploy's log in Netlify. Run `npm run build` locally; it shows the same error |
| A review photo shows a letter instead | Google changed or removed the photo; copy the new image address (see [Reviews](#reviews-faq-highlights)) or leave it as the letter |
| New banner photo is blank on phones | Add the `-800.webp` copy next to the `.webp` file |
| WhatsApp shows the old link preview | Share `https://timetopack.in/?v=3` in a new chat; WhatsApp caches previews |
| Analytics shows no visits | Make sure the **timetopack.in** property is selected (not `time-to-pack-crm`); visits from localhost are never counted |
| Search Console says "not verified" | The TXT record in Netlify DNS was removed; add it back from Search Console → **Settings → Ownership verification** |
| `npm run dev` or `build` fails with a Node error | Install Node.js 20.19+ or 22.12+ |

---

## Tech stack

- [React 19](https://react.dev) (with build-time pre-rendering via `react-dom/server` and hydration)
- [Vite 8](https://vite.dev) with `@vitejs/plugin-react`
- Plain CSS (no framework), Google Fonts
- Google Analytics 4 (gtag.js), JSON-LD structured data
- No backend or database; enquiries use WhatsApp click-to-chat (`wa.me`) links
- Hosted on Netlify with Netlify DNS and Let's Encrypt HTTPS

---

## Project history

| Date | Change |
|---|---|
| 14 Dec 2026 | Rebuilt the original single-file site as this React + Vite project; favicon set from the logo |
| 14 Dec 2026 | Live on Netlify; `timetopack.in` bought at GoDaddy, Netlify DNS and HTTPS set up |
| 14 Dec 2026 | Banner photo slider and site-wide animations; colour-corrected beach photo |
| 14 Dec 2026 | WhatsApp / social link preview image fixed |
| 14 Dec 2026 | Our services section, rentals & activities price cards, How it works, mobile menu |
| 14 Dec 2026 | Text contrast fixes across all cards; scroll-animation fix; always-light theme |
| 14 Dec 2026 | Google reviews with reviewer profile photos; review count 45 |
| 14 Dec 2026 | Google Analytics 4 with enquiry click tracking |
| 14 Dec 2026 | Google Search Console verified; sitemap and robots.txt; Analytics linked to Search Console |
| 14 Dec 2026 | Business details for Google (structured data), Rich Results Test passed |
| 15 Dec 2026 | SEO and speed: pre-rendered HTML, keyword title/headings, WebP photos, non-blocking fonts, deferred Analytics; PageSpeed mobile 100 / 100 / 100 / 100 |

---

© Time To Pack · Affordable trips, premium experiences · Pondicherry · Kerala · Andaman · and beyond
