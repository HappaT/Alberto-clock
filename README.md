# Alberto Clock Company

A responsive, single-page website for a luxury watch and clock company. It has a dark, gold-accented design, a full-width video hero, featured watches, a brand collection, customer testimonials, and smooth scroll-reveal animations.

**Live demo:** https://alberto-clock-lemon.vercel.app/#/

<!-- Add screenshots here:
![Home page (desktop)](./screenshots/home-desktop.png)
![Home page (mobile)](./screenshots/home-mobile.png)
-->

**Stack:** React 19 + Vite + React Router + Bootstrap 5 | **Hosting:** Vercel | **Last updated:** December 2026

---

## Table of Contents

1. [Features](#1-features)
2. [Tech Stack](#2-tech-stack)
3. [Getting Started](#3-getting-started)
4. [Project Structure](#4-project-structure)
5. [Routing](#5-routing)
6. [Customization Guide](#6-customization-guide)
7. [Vercel Deployment: Step by Step](#7-vercel-deployment-step-by-step)
8. [SEO and Performance](#8-seo-and-performance)
9. [Going Live Checklist](#9-going-live-checklist)
10. [Cost Breakdown](#10-cost-breakdown)
11. [Troubleshooting](#11-troubleshooting)
12. [Known Issues and Roadmap](#12-known-issues-and-roadmap)
13. [Author and License](#13-author-and-license)

---

## 1. Features

### Home page sections

| Section | Description |
| --- | --- |
| **Hero** | Full-width background video with a dark gradient overlay so white text stays readable. Edge to edge, touching the navbar above. |
| **Services** | Icon cards (Bootstrap Icons) describing what the company offers. |
| **Featured Watches** | Full-width navy band with a gold border, showing highlighted pieces. |
| **Brand Collection** | Luxury band with hover-lift tiles for Rolex, Patek Philippe, Audemars Piguet, Cartier, Vacheron Constantin, and Hublot. Each brand has its own typography. |
| **Testimonials** | Quote cards with star ratings and customer names. |
| **News Insight** | Full-width photo banner with a headline, subtitle, and call-to-action button. |

### Interaction and polish

- **Scroll-reveal animations:** sections fade and pop in as you scroll, and cards inside a row animate one after another (staggered delays). Powered by a custom `useScrollReveal` hook and `data-reveal` attributes.
- **Hover and focus effects:** brand tiles lift, glow gold, and reveal a "go" label. Keyboard users get clear focus outlines.
- **Multi-page navigation:** client-side routing (Home, About, and more) with no full page reloads.
- **Responsive design:** fluid typography with `clamp()`, Bootstrap's grid, and mobile-specific styles for the news banner.

### Accessibility

- Visible `:focus-visible` outlines on interactive elements
- `prefers-reduced-motion` support: animations are switched off and content stays visible for users who request less motion
- Semantic structure (headings, `figure`/`figcaption` and `blockquote` for testimonials)

---

## 2. Tech Stack

| Area | Tool | Version |
| --- | --- | --- |
| UI library | React | ^19.3.1 |
| Build tool / dev server | Vite | ^8.4.0 |
| Routing | React Router (`react-router-dom`) | ^7.18.7 |
| CSS framework | Bootstrap | ^5.3.9 |
| Icons | Bootstrap Icons | ^1.13.2 |
| Linting | ESLint + react-hooks and react-refresh plugins | ^10.15.0 |
| Hosting | Vercel | n/a |

The package is named `eproject` and uses ES modules (`"type": "module"`).

---

## 3. Getting Started

### 3.1 Prerequisites

- **Node.js**, a recent LTS version (20.19 or newer recommended). Check with `node -v`.
- **npm**, which comes with Node.js. Check with `npm -v`.
- **Git** to clone the repository.

### 3.2 Installation

```bash
# 1. Clone the repository
git clone <your-repository-url>

# 2. Move into the project folder
cd <your-project-folder>

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local address shown in the terminal (usually `http://localhost:5173`). The page reloads automatically when you save a file.

### 3.3 Available scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with hot module reloading |
| `npm run build` | Creates an optimized production build in the `dist/` folder |
| `npm run preview` | Serves the production build locally so you can test it before deploying |
| `npm run lint` | Runs ESLint across the project and reports problems |

### 3.4 Recommended workflow before every push

```bash
npm run lint      # fix any warnings or errors
npm run build     # confirm the production build succeeds
npm run preview   # click through the built site once
```

---

## 4. Project Structure

> Adjust this tree to match your real folders.

```
.
├── public/                # Static files copied as-is (favicon, robots.txt, videos)
├── src/
│   ├── assets/            # Images (e.g. news-insight.jpg)
│   ├── components/        # Reusable UI pieces (Navbar, Footer, cards)
│   ├── hooks/
│   │   └── useScrollReveal.js   # Scroll-reveal animation hook
│   ├── pages/             # Page components (Home, About, ...)
│   ├── styles/            # CSS files (home page styles, theme variables)
│   ├── App.jsx            # Router and layout
│   └── main.jsx           # App entry point
├── index.html             # HTML shell (title, meta tags)
├── package.json
└── vite.config.js
```

---

## 5. Routing

The site uses **React Router with hash-based URLs**, for example:

```
https://alberto-clock-lemon.vercel.app/#/          -> Home
https://alberto-clock-lemon.vercel.app/#/about     -> About
```

### Why this matters

- **Refreshing a page works everywhere.** The part after `#` is never sent to the server, so hosts like Vercel always serve `index.html`. No extra server configuration is needed.
- **SEO is limited.** Search engines generally treat everything after `#` as one page, so `/#/about` is not indexed as a separate page. If search ranking matters, switch to clean URLs (see below).

### Switching to clean URLs (optional)

1. In `App.jsx` or `main.jsx`, replace `HashRouter` with `BrowserRouter`.
2. Add a `vercel.json` file in the project root so direct visits and refreshes do not return 404:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

3. Update any hard-coded links that contain `#/`.

---

## 6. Customization Guide

### 6.1 Theme colors

Most colors come from CSS variables defined at the top of the stylesheet:

| Variable | Purpose |
| --- | --- |
| `--gold` | Main accent color (headings, borders, icons) |
| `--gold-light` | Lighter gold for highlights and hover states |
| `--panel` | Card background color |
| `--muted` | Secondary (grey) text |
| `--text` | Main body text |
| `--sec-gap` | Vertical spacing between home page sections |

Change a variable once and the whole site updates.

### 6.2 Featured watches background

In `.featured-band`, change `--featured-bg` to recolor the section:

```css
.featured-band { --featured-bg: #16233f; }
```

### 6.3 Hero video

- Place your video in `public/` (or `src/assets/`) and point the `<video>` source to it.
- Use `autoPlay muted loop playsInline` so it plays on mobile browsers.
- Keep the file small (ideally under 5 MB, 1080p or lower, compressed MP4/WebM). A heavy video is the biggest cause of a slow home page.
- Adjust the focal point with `object-position` on `.hero-video`.

### 6.4 News Insight background image

Set the image with the `--ni-img` variable:

```css
.news-insight { --ni-img: url('../assets/news-insight.jpg'); }
```

### 6.5 Brand tiles

Each brand has its own class (`.brand-rolex`, `.brand-patek`, `.brand-ap`, `.brand-cartier`, `.brand-vacheron`, `.brand-hublot`) that controls font, size, and letter-spacing. To add a brand, create a tile with a new class and add a matching rule.

### 6.6 Scroll-reveal animation

Add `data-reveal` to any section and the `useScrollReveal` hook will animate it when it enters the viewport. Cards inside a `.row` animate in sequence automatically (up to six, with increasing delays).

---

## 7. Vercel Deployment: Step by Step

### 7.1 First-time deployment from GitHub

**Prerequisites:** a GitHub account with the project pushed to a repository, and a Vercel account (sign up at https://vercel.com using your GitHub login).

1. Go to https://vercel.com/new.
2. Click **Import Git Repository**.
3. If prompted, click **Install Vercel for GitHub** and grant access to your repository.
4. Select your project repository from the list.
5. Confirm the build settings (Vercel usually auto-detects Vite):

| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

6. Click **Deploy**.
7. Wait 1 to 3 minutes. Your site goes live at a `*.vercel.app` address.

Every later `git push` to your main branch redeploys the site automatically.

### 7.2 Environment variables

This project does not need any environment variables right now. If you add an API later:

- In Vercel go to **Project > Settings > Environment Variables**.
- Vite only exposes variables that start with `VITE_` to browser code (for example `VITE_API_URL`).
- Never put secret keys in a `VITE_` variable. Anything in browser code is public.
- After adding or changing variables, **redeploy** so the change takes effect.

### 7.3 Custom domain (optional)

**Step 1: Add the domain in Vercel**

1. Go to **Project > Settings > Domains**.
2. Type your domain (for example `yourdomain.com`) and click **Add**.
3. Add the `www` version too, and choose which one is the primary (the other redirects to it).

**Step 2: Configure DNS at your registrar**

Vercel shows the exact records it needs. Typical values:

```
Type: A      Name: @     Value: 76.76.21.21
Type: CNAME  Name: www   Value: cname.vercel-dns.com
```

Alternatively, point your nameservers to Vercel (`ns1.vercel-dns.com` and `ns2.vercel-dns.com`) and let Vercel manage DNS. Always use the values Vercel shows in your dashboard if they differ.

**Step 3: Wait for propagation**

- DNS changes take from 5 minutes to 48 hours (usually under an hour).
- Check progress at https://dnschecker.org.
- Vercel issues a free SSL certificate automatically once DNS is correct.

### 7.4 Preview deployments

Every push to a non-production branch (for example `development`) or pull request gets its own preview URL.

1. Push changes to a branch.
2. Open the Vercel dashboard and click the preview link.
3. Test it, then merge into `main` to publish to production.

### 7.5 Vercel Analytics (optional)

1. Install: `npm install @vercel/analytics`
2. Add the component in `src/main.jsx`:

```jsx
import { Analytics } from "@vercel/analytics/react";

// inside your render:
<>
  <App />
  <Analytics />
</>
```

3. In the Vercel dashboard open **Project > Analytics** and click **Enable**, then redeploy.

You get page views, top pages, referrers, device and country breakdowns, and Core Web Vitals, without cookies.

---

## 8. SEO and Performance

### 8.1 Basic meta tags

In `index.html`, make sure the `<head>` has:

```html
<title>Alberto Clock Company | Luxury Watches</title>
<meta name="description" content="Browse luxury watches from Rolex, Patek Philippe, Audemars Piguet, Cartier and more at Alberto Clock Company." />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link rel="icon" href="/favicon.ico" />
```

### 8.2 Social sharing (Open Graph and Twitter Cards)

```html
<meta property="og:title" content="Alberto Clock Company" />
<meta property="og:description" content="Luxury watches and timepieces." />
<meta property="og:image" content="https://your-domain.com/og-image.jpg" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
```

Image tips: at least 1200x630 px, JPG or PNG, under 5 MB, with the watch clearly visible on a clean background.

Test your cards at:
- Facebook: https://developers.facebook.com/tools/debug/
- LinkedIn: https://www.linkedin.com/post-inspector/

### 8.3 robots.txt and sitemap

Create `public/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://your-domain.com/sitemap.xml
```

If you move to clean URLs (see Routing), also create a `public/sitemap.xml` listing your pages and submit it in Google Search Console (https://search.google.com/search-console).

### 8.4 Image SEO

- Give every image descriptive `alt` text, for example: `Rolex Submariner 41mm black dial steel watch`.
- Compress images before adding them (WebP or optimized JPG).
- Set explicit `width` and `height` on images to prevent layout shift.

### 8.5 Core Web Vitals tips

- **LCP (largest content):** keep the hero video or poster image light. Add a `poster` image to the `<video>` so something shows instantly.
- **CLS (layout shift):** reserve space for images and video.
- **Bundle size:** lazy-load pages with `React.lazy()` and `Suspense`.

Measure with Chrome DevTools **Lighthouse** (aim for 90+ in every category) and https://pagespeed.web.dev.

### 8.6 Single-page app note

Search engines can render JavaScript sites, but with a delay. For a business that depends on search traffic, prefer clean URLs (`BrowserRouter`), a unique `<title>` and description per page, and a sitemap.

---

## 9. Going Live Checklist

### Content and code

- [ ] No placeholder text ("Lorem ipsum") or test content left
- [ ] No typos on Home, About, or any other page
- [ ] `npm run lint` passes with no errors
- [ ] `npm run build` succeeds
- [ ] Removed duplicate CSS declarations (for example in `.home-heading` and `.home-service`)
- [ ] No stray characters or diff markers in the CSS files

### Functionality

- [ ] Every navigation link, button, and footer link works
- [ ] Refreshing on `/#/about` (and every other route) works
- [ ] All images and the hero video load
- [ ] Contact details, social links, and any WhatsApp or phone links are correct
- [ ] No red errors in the browser console (DevTools > Console)
- [ ] No failed requests (DevTools > Network)

### Responsive and accessibility

- [ ] Tested on a real phone (iPhone Safari and Android Chrome at minimum)
- [ ] Tested in DevTools device mode: iPhone SE, iPhone 14 Pro, iPad
- [ ] No horizontal scrollbar at any width
- [ ] Touch targets at least 44x44 px
- [ ] Content stays visible with reduced motion enabled and with JavaScript animations disabled

### Performance

- [ ] Lighthouse 90+ for Performance, Accessibility, Best Practices, and SEO
- [ ] Hero video compressed (under about 5 MB)
- [ ] Tested on throttled "Slow 3G" in DevTools

### Domain and SEO (if applicable)

- [ ] Domain added in Vercel and DNS configured
- [ ] SSL padlock shows on the live domain
- [ ] `www` redirects to the main domain (or the reverse)
- [ ] `robots.txt` and sitemap in place
- [ ] Site added to Google Search Console
- [ ] Social share preview tested on Facebook and LinkedIn

---

## 10. Cost Breakdown

> Prices change. Check the official pages before you decide: https://vercel.com/pricing

### 10.1 Hosting (Vercel)

| | Hobby (Free) | Pro |
| --- | --- | --- |
| Price | $0 | About $20 per month |
| Custom domain | Yes | Yes |
| Automatic SSL | Yes | Yes |
| Preview deployments | Yes | Yes |
| Commercial use | **Not allowed** | Yes |

**Recommendation:** the free Hobby plan is fine for a portfolio, learning project, or demo. If the site is used to run a real business, Vercel's terms require a paid plan.

### 10.2 Domain

| Registrar | .com per year (approx.) |
| --- | --- |
| Namecheap | $10 to $13 |
| Porkbun | About $10 |
| GoDaddy | $12 to $20 |

Tips: enable auto-renewal and WHOIS privacy protection.

### 10.3 Estimated total

| Setup | Monthly cost |
| --- | --- |
| Portfolio / demo (Hobby + default `.vercel.app` address) | $0 |
| Portfolio + custom domain | About $1 (domain amortized) |
| Business site (Pro + custom domain) | About $21 |

---

## 11. Troubleshooting

| Problem | Likely cause | Fix |
| --- | --- | --- |
| Blank page after deploy | Wrong output directory | Set Output Directory to `dist` and redeploy |
| 404 on refresh (clean URLs) | Missing SPA rewrite | Add the `vercel.json` rewrite from the Routing section |
| Sections invisible | Scroll-reveal script did not run | Check the console for errors, and make sure `useScrollReveal` is called and `data-reveal` is set |
| Horizontal scrollbar on desktop | `100vw` full-width bands include the scrollbar width | Add `overflow-x: clip` (or `hidden`) to `body` or the page wrapper |
| Hero video does not play on mobile | Missing attributes | Use `autoPlay muted loop playsInline` |
| Images missing after deploy | Wrong path or filename case | Linux hosting is case-sensitive: `Logo.png` is not `logo.png` |
| `npm run dev` fails to start | Old Node version | Upgrade Node.js to a recent LTS release |
| Changes not showing on live site | Build cache or browser cache | Redeploy and hard refresh (Ctrl+Shift+R) |

---

## 12. Known Issues and Roadmap

### Cleanup to do

- Remove duplicated CSS declarations (the last value wins, so the earlier ones are dead code)
- Make sure the News Insight banner's negative bottom margin lines up with the footer on every screen size
- Add a no-JavaScript fallback so revealed sections are never stuck at `opacity: 0`

### Ideas for the future

- Watch catalog or inventory page with filtering by brand and price
- Individual watch detail pages
- Contact or inquiry form
- Switch to clean URLs for better SEO
- Dark/light theme toggle
- Analytics and a sitemap

---

## 13. Author and License

**Author:** Alberto <!-- add your GitHub, LinkedIn, or portfolio link -->

**License:** <!-- e.g. MIT. Add a LICENSE file, or delete this line -->

---

*If you find a bug or have a suggestion, open an issue on the repository.*
