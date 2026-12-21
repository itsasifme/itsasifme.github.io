<div align="center">

# itsasifme.github.io

Portfolio website built with Astro, Tailwind CSS and Alpine.js, with my experience, skills and projects.

[![Deploy](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/deploy.yml)
[![Links](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/links.yml/badge.svg)](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/links.yml)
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
npm run lint      # ESLint and Prettier
npm run format    # fixes formatting
npm run check     # type check, catches missing translations
npm run build     # builds the site into dist/
npm run preview   # serves dist/
```

## Tests

```bash
npx playwright install chromium   # once
npm test                          # builds the site, then runs the tests
```

The [Playwright](https://playwright.dev) tests in `tests/` open both languages on desktop and mobile. They check that the pages load with no errors, that the SEO and hreflang tags are right, that images exist, and that the language button, the language banner, dark mode, the mobile menu and the 404 page work.

The Links workflow checks every link on the site with [lychee](https://lychee.cli.rs), on each push and every Monday. Sites that block bots are listed in `lychee.toml` with the reason.

## Deploy

The Deploy workflow lints, type checks, builds and tests the site on every push and pull request, and publishes it to GitHub Pages from `main`.
