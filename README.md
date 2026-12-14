<div align="center">

# itsasifme.github.io

Portfolio website built with Tailwind CSS and Alpine.js, with my experience, skills and projects.

[![Build](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/build.yml/badge.svg)](https://github.com/itsasifme/itsasifme.github.io/actions/workflows/build.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-3-8BC0D0?logo=alpinedotjs&logoColor=white)

</div>

---

The source of my portfolio site, live at [itsasif.me](https://itsasif.me).

It's one `index.html` page with Alpine.js from a CDN. Open `index.html` in a browser to see it locally.

## CSS

The styles are built with Tailwind CSS into `css/site.css`, which is committed because GitHub Pages serves the files as they are. After you change any classes in `index.html`, rebuild it:

```bash
npm install
npm run build    # or npm run watch while you work
```

The Build workflow checks that `css/site.css` matches `index.html`.
