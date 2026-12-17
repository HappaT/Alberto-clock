# Alberto Watch Company

A multi-page website for a watch repair, appraisal and retail store, built with
React, Vite, React Router (hash routes) and Bootstrap 5.

## Run it

```bash
npm install
npm run dev      # development server with live reload
npm run build    # production build into dist/
npm run preview  # try the production build locally
npm run lint     # code check
```

## Pages

Home, Products, Price List, Technology, Gallery, Store Locator, Support, About Us,
Contact, Site Map, and a 404 page. Links look like `#/products`, so the site works on any
static host (GitHub Pages, Netlify, Vercel) without server settings.

## Where things are

```
public/                  files served as they are
  watches.json           every watch (name, brand, price, photo, specs, line-up)
  gallery.json           gallery photos and their brand categories
  stores.json            stores (city, address, hours, phone, coordinates)
  support.json           FAQs and support topics
  technology.json        technology cards and the movement comparison table
  images/                watch and gallery photos used by the JSON files
src/
  main.jsx, App.jsx      app start-up and the page routes
  pages/                 one file (and one .css) per page
  components/            Navbar (hover menus), WatchCard, WatchModal, Lightbox, Footer, Ticker ...
  data/
    home.js              Home text: services, brand tiles, testimonials
    menus.js             tiles in the Products / Technology / Gallery / Store Locator menus
    brandLogos.js        small logos that pop up on watch cards
    company.js, pages.js company details and the Site Map
  hooks/                 useWatches, useGeolocation, useScrollReveal (scroll animation)
  assets/                images imported by the code
    hero/                Home hero video and its poster frame
    menu/                photos for the dropdown menus (file name = tile id)
    brands/              brand logos for the watch cards (file name = brand in lowercase-with-dashes)
    news-insight.jpg     News Insight banner
```

## Common edits

- **Add or change a watch:** edit `public/watches.json` and put its photo in `public/images/`.
- **Add gallery photos:** edit `public/gallery.json` (category must match a brand name).
- **Change Home text or testimonials:** edit `src/data/home.js`.
- **Change a dropdown tile photo:** replace the file in `src/assets/menu/<menu>/` (keep the file name).
- **Change the hero video:** replace `src/assets/hero/hero.mp4` (and `hero-poster.jpg`).
- **Colors:** `:root` at the top of `src/index.css`. Section spacing: `--sec-gap` in the same place.

## Put it online

The site is static, so any static host works. For GitHub Pages this repo includes
`.github/workflows/deploy.yml`: in the repo go to **Settings > Pages > Source** and choose
**GitHub Actions**, then every push to `main` publishes the site.
