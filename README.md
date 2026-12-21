<div align="center">

# itsasifme.github.io

Portfolio website built with Astro, Tailwind CSS and Alpine.js, with my experience, skills and projects.

[![Deploy](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-3-8BC0D0?logo=alpinedotjs&logoColor=white)

</div>

---

The source of my portfolio site, live at [itsasif.me](https://itsasif.me).

It's a static [Astro](https://astro.build) site in English and German (`/de/`).

- `src/i18n/` has all the text, one file per language. `de.ts` must have the same keys as `en.ts`, and `npm run check` fails if one is missing.
- `src/data/` has links, logos, icons and colors, the same in every language.
- `src/components/` builds the page from both.
- `public/` has images and other files served as they are.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # type check, catches missing translations
npm run build     # builds the site into dist/
npm run preview   # serves dist/
```

## Deploy

The Deploy workflow builds the site on every push and pull request, and publishes it to GitHub Pages from `main`.
