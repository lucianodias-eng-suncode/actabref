# Quality reports

Dated Lighthouse reports for https://actabref.pages.dev/, kept here as a before/after history. This folder is outside `public/`, so Cloudflare Pages does not publish it.

| File | What it is |
|---|---|
| `lighthouse-mobile-dec-2026.html` / `.json` | Mobile preset, 18 December 2026 |
| `lighthouse-desktop-dec-2026.html` / `.json` | Desktop preset, 18 December 2026 |

## Method

Lighthouse 12.8.2, Chrome headless, run against a local static server that serves `public/` with gzip and long cache lifetimes. It does not apply the headers from `public/_headers` or go through a CDN, so results can differ from the live site and from PageSpeed Insights.

```bash
npm i lighthouse@12
npx lighthouse http://localhost:8000/ --chrome-flags="--headless=new --no-sandbox" --output=json --output=html --output-path=lighthouse-mobile
npx lighthouse http://localhost:8000/ --preset=desktop --chrome-flags="--headless=new --no-sandbox" --output=json --output=html --output-path=lighthouse-desktop
```

For the current figure on the live site, use the PageSpeed Insights links in the main README.

## Adding a new report

Name it `lighthouse-<preset>-<mon>-<year>.html` and `.json` (for example `lighthouse-mobile-jan-2027.html`) and keep the older ones.
