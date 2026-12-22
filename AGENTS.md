# Repository Guidelines (`pasmimmo.github.io`)

This repository hosts the interactive portfolio and ATS-friendly Curriculum Vitae of **Domenico Pascucci (`@pasmimmo`)**, deployed to GitHub Pages via GitHub Actions.

## Core Principles

1. **Single Source of Truth (`src/data/cv.json`):**
   - All resume data, layer definitions (`L0`, `L1`, `L2`), experiences, STAR stories, homelab projects, education, languages, milestones, and localized UI strings live in `src/data/cv.json`.
   - `docs/cv-en.md`, `docs/cv-it.md`, and `docs/architecture-stack.md` are **generated** by `scripts/generate-docs.mjs`. Never edit those files by hand.
   - All views (Interactive X-Ray, Classic CV, and Printable A4 ATS CV) render strictly from `src/data/cv.json`. Never hardcode resume data inside HTML or JavaScript templates.

2. **Language Policy:**
   - All source code, comments, commit messages, scripts, GitHub Actions workflows, `README.md`, `AGENTS.md`, and `.agents/` skills must be written in **English**.
   - The website defaults to **English (`en`)** with **Italian (`it`)** available via the language toggle (`localStorage` key `pasmimmo_lang`, URL query `?lang=en|it`).
   - Keep strict structural parity between `en` and `it` locales in `src/data/cv.json`.

3. **Privacy & Security:**
   - Never add sensitive PII (e.g., `birthDate`, home `address`, personal `phone`) to `src/data/cv.json` or public documentation. `scripts/validate-data.mjs` enforces this.
   - Escape all dynamic content interpolated into HTML templates (`escapeHtml()` in `src/js/utils.js`).
   - Do not reintroduce the Tailwind Play CDN or suppress `console.warn`. Always build static minified CSS with `@tailwindcss/cli`.
   - Workflows follow least privilege (`permissions: contents: read` unless deploying to Pages).

4. **Browser Support & Modern Web Standards:**
   - Target **Baseline Widely Available** features with zero heavy runtime polyfills.
   - Newly available APIs (such as Popover API `popover="auto"` and CSS Anchor Positioning) are encouraged as progressive enhancements with lightweight (`<= 25` lines) feature-detected fallbacks.
   - Opt into persistent animations inside `@media (prefers-reduced-motion: no-preference)`.
   - Replace UI emojis with consistent inline SVG icons (`src/js/icons.js`).

5. **Branching & Commits:**
   - Never commit directly to `main`. Create changes on `develop` (or feature branches targeting `develop`) and merge to `main` via Pull Request.
   - Use English Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `ci:`).

## Local Toolchain (Docker-First)

If Node.js is not installed natively, run commands inside `node:22-bookworm-slim` (matches GitHub Actions `ubuntu-latest` glibc for `@tailwindcss/oxide`):

```powershell
# Install dependencies (updates package-lock.json)
docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm install

# Validate cv.json, check docs drift, and build dist/
docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm run check

# Regenerate Markdown ATS resumes and architecture spec from cv.json
docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm run docs:generate

# Local preview of built site (Python 3)
py -m http.server 4173 --directory dist
```

## Directory Map

- `src/data/cv.json` — Single Source of Truth (EN/IT)
- `src/assets/` — `avatar.svg`, `favicon.svg`, `qr-code.svg`, `og-image.svg`, `og-image.png`
- `src/styles/main.css` — Tailwind v4 input, `@theme` tokens, print & reduced-motion rules
- `src/js/` — Zero-framework ES modules (`main.js`, `state.js`, `icons.js`, `utils.js`, `render-*.js`)
- `src/index.html`, `src/404.html`, `src/robots.txt`, `src/sitemap.xml` — Static entry points
- `scripts/` — `validate-data.mjs`, `generate-docs.mjs`, `build.mjs`
- `docs/` — Generated ATS Markdown resumes & 3-layer stack specification
- `.github/workflows/` — `ci.yml` (validation/build) and `deploy.yml` (GitHub Pages)
