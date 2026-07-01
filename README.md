# Oslo: A 5-Day Journey

An interactive, responsive single-page travel itinerary for Oslo, Norway — built for static hosting on GitHub Pages.

## Features

- **Nordic minimalist design** — clean typography, muted fjord blues and slate grays
- **Interactive Leaflet map** — click timeline stops to pan/zoom; route segments highlight per day
- **Day-by-day navigation** — tabs for Days 1–5 plus a Food & Dining sidebar
- **Mobile-first layout** — split-screen on desktop, stacked on mobile
- **Zero backend** — pure HTML, CSS, and JavaScript

## Local Preview

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`

## GitHub Pages Deployment

1. Push this repository to GitHub
2. Go to **Settings → Pages**
3. Set source to **Deploy from branch** → `main` → `/ (root)`
4. Your site will be live at `https://<username>.github.io/<repo-name>/`

All asset paths are relative (`./css/style.css`, `./js/app.js`) so the site works under any subdirectory.

## Structure

```
├── index.html      # Main page
├── css/style.css   # Custom Nordic theme & animations
├── js/app.js       # Itinerary data, map logic, UI
└── README.md
```

## Tech Stack

- [Tailwind CSS](https://tailwindcss.com/) (CDN)
- [Leaflet.js](https://leafletjs.com/) (CDN)
- [Lucide Icons](https://lucide.dev/) (CDN)
- Google Fonts: DM Sans + Playfair Display
