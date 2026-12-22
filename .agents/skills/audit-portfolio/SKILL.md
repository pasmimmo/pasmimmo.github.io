---
name: audit-portfolio
description: >-
  Use this skill when running a pre-PR quality, accessibility, performance, print,
  and content consistency audit on pasmimmo.github.io.
---

# Audit Portfolio Skill

## Checklist

1. **Automated pipeline checks:**
   - Run `npm run check` (or via `docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm run check`).
   - Verify `dist/assets/styles.css` is minified and non-empty, and `dist/index.html` contains zero references to `cdn.tailwindcss.com`.

2. **Local preview:**
   - Start a static server: `py -m http.server 4173 --directory dist`.
   - Verify zero console errors and zero console warnings on `http://localhost:4173/`.

3. **Functional matrix:**
   - Default language loads as **English (`en`)**; switcher toggles `EN ↔ IT` cleanly.
   - Interactive X-Ray: buttons (`L0`, `L1`, `L2`, `ALL`), range slider (`aria-valuetext`), keyboard shortcuts (`0`, `1`, `2`, `A`), inline SVG layer click & keyboard activation (`Enter`/`Space`), context filters (`All`, `Sisal`, `WBA`, `Homelab & IoT`), expandable experience & STAR details.
   - Contacts popover opens via button click, dismisses on outside click and `Escape`.
   - Classic CV: all milestone buttons jump accurately (including `section-education`), Executive/Tech Lead summary switcher toggles correctly.
   - Print A4 emulation (`@media print`): EN and IT render full language details, data-driven skills, and fit cleanly on 2 pages.
   - Check `/404.html` renders properly with a working home link.

4. **Accessibility & Performance:**
   - Verify keyboard focus visibility, contrast ratios, semantic landmarks, `aria-pressed` / `aria-expanded` / `aria-controls` states, and `prefers-reduced-motion` handling.
   - Check responsive layout on mobile (`390×844`) and desktop (`1280×800`+).
   - Confirm SEO metadata: `canonical`, `og:image`, `twitter:card`, JSON-LD `Person`, `robots.txt`, and `sitemap.xml`.

5. **Document findings:**
   - Record any open discrepancies or follow-up items before merging to `main`.
