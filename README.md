<div align="center">

# itsasifme.github.io

My portfolio site at [itsasif.me](https://itsasif.me), in English and German, built with Astro, Tailwind CSS and Alpine.js.

[![Build and Deploy](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/build.yml/badge.svg)](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/build.yml)
[![Link Check](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/links.yml/badge.svg)](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/links.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-3-8BC0D0?logo=alpinedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-tested-2EAD33?logo=playwright&logoColor=white)
![Languages](https://img.shields.io/badge/languages-EN%20%7C%20DE-555)

</div>

---

![The site in English with the light theme, and in German with the dark theme](docs/preview.webp)

This is the source of my portfolio: experience, projects, skills, certificates and awards on one page. It's a static site, so GitHub Pages serves plain HTML, CSS and a little JavaScript.

## What's inside

- **Two languages.** English at `/`, German at `/de/`. A 🌐 button in the menu switches between them.
- **Language banner.** If your browser prefers the other language, a small banner offers it. It never redirects you, and it remembers your choice.
- **Light and dark mode.** It follows your system setting, remembers your choice, and never flashes the wrong theme while loading.
- **No outside servers.** Fonts, icons and scripts are bundled with the site. Nothing loads from Google or a CDN, so visitor data stays private.
- **SEO.** hreflang tags, a sitemap, structured data and a link preview image for each language.
- **Tested.** Playwright tests on desktop and mobile, type checks, linting and a weekly check for broken links.

## Quick start

You need [Node.js](https://nodejs.org) 22.23 or newer. CI uses Node 24.

```bash
npm install
npm run dev
```

Then open http://localhost:4321. The page reloads when you save a file.

## Commands

| Command           | What it does                                        |
| :---------------- | :-------------------------------------------------- |
| `npm run dev`     | Starts the dev server at http://localhost:4321      |
| `npm run build`   | Builds the site into `dist/`                        |
| `npm run preview` | Serves the built site from `dist/`                  |
| `npm run lint`    | Runs ESLint and checks the formatting with Prettier |
| `npm run format`  | Fixes the formatting                                |
| `npm run check`   | Type check. Fails if a German text is missing       |
| `npm test`        | Builds the site and runs the Playwright tests       |

Before the first `npm test`, install the test browser once with `npx playwright install chromium`.

## Project layout

```
src/
├── i18n/          All the text. en.ts, de.ts and a small helper
├── data/          Links, logos, icons and colors. The same in every language
├── components/    The page sections: Nav, Hero, Experience, Projects and so on
├── layouts/       The HTML <head>: meta tags, hreflang, link previews
├── pages/         index.astro, de/index.astro, 404.astro and sitemap.xml.ts
├── scripts/       Menu, scroll animations, dark mode and the network background
└── styles/        Site CSS on top of Tailwind
public/            Images and files served as they are
tests/             Playwright tests
```

## Editing the content

- **Change a text:** edit it in `src/i18n/en.ts`, and the same place in `src/i18n/de.ts`.
- **Add a project or a job:** add its logo, colors and tags in `src/data/`, then its text in both language files. `npm run check` tells you if a text is missing.
- **Add a tag:** give it an icon in `src/data/tags.ts` first. Using a tag with no icon is a type error.
- **Add a language:** copy `de.ts`, translate it, and add the language in `src/i18n/index.ts`. Then add a page for it in `src/pages/`, like `de/index.astro`.

## Tests and checks

The [Playwright](https://playwright.dev) tests in `tests/` open both languages on desktop and mobile. They check that:

- the pages load with no errors, and nothing loads from other servers
- the SEO and hreflang tags and the link preview images are right
- all images exist and every menu link goes to a section
- the 🌐 button, the language banner, dark mode and the mobile menu work
- the 404 page shows the right language
- the German text has the same items as the English, with nothing empty

The Link Check workflow checks every link on the site with [lychee](https://lychee.cli.rs), on pull requests, on pushes to `main` and every Monday. Sites that block bots are listed in `lychee.toml`, each with the reason.

## Deploy

The Build and Deploy workflow runs on pull requests and on pushes to `main`. It lints, type checks, builds and tests the site. On `main`, it then publishes the site to GitHub Pages.

In the repo settings, under **Pages**, the source must be set to **GitHub Actions**.

## Credits

- Animated emoji: [Noto Emoji](https://github.com/googlefonts/noto-emoji) by Google, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [public/images/emoji/CREDITS.md](public/images/emoji/CREDITS.md).
- Font: [Inter](https://rsms.me/inter/) by Rasmus Andersson, via [Fontsource](https://fontsource.org).
- Icons: [Font Awesome](https://fontawesome.com) Free and [Devicon](https://devicon.dev).

## License

The code is under the [MIT License](LICENSE). The text, photo and logos are mine or belong to their owners, so please don't reuse them as your own.
