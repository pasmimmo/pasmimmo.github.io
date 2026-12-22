# pasmimmo.github.io

[![CI](https://github.com/pasmimmo/pasmimmo.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/pasmimmo/pasmimmo.github.io/actions/workflows/ci.yml)
[![TruffleHog](https://github.com/pasmimmo/pasmimmo.github.io/actions/workflows/trufflehog.yml/badge.svg)](https://github.com/pasmimmo/pasmimmo.github.io/actions/workflows/trufflehog.yml)
[![Live Portfolio](https://img.shields.io/badge/Live-pasmimmo.github.io-007c62)](https://pasmimmo.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-ffd152.svg)](LICENSE)

Interactive **3-Layer Architecture Portfolio** and **ATS-friendly Curriculum Vitae** for **Domenico Pascucci (`@pasmimmo`)** — *Technical Architect & DevSecOps Specialist*.

Live site: [https://pasmimmo.github.io/](https://pasmimmo.github.io/)

## Key Features

- **Single Source of Truth (`src/data/cv.json`):** Every view (Interactive X-Ray, Classic CV, A4 Printable ATS CV) and every Markdown document in `docs/` derives from one validated JSON schema with strict EN/IT parity.
- **Interactive 3-Layer Stack X-Ray:** Explore skills, work experiences, troubleshooting STAR stories, and homelab projects across `L0 · Core`, `L1 · Platform`, and `L2 · Cloud` via buttons, slider, keyboard shortcuts (`0`, `1`, `2`, `A`), or interactive inline SVG layers.
- **Bilingual (EN default, IT optional):** Full English and Italian content toggled cleanly with persistence (`localStorage`) and query override (`?lang=it`).
- **Static Zero-Framework Production Build:** Built with Tailwind CSS v4 CLI (`@tailwindcss/cli`) and vanilla ES modules — no Play CDN, no runtime framework overhead, no console warning hacks.
- **Accessibility & SEO:** Semantic HTML landmarks, native Popover API with lightweight fallback, keyboard-accessible SVG controls, `prefers-reduced-motion` support, WCAG AA color contrast, OpenGraph/Twitter preview card, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, and a branded `404.html`.
- **Automated CI/CD:** GitHub Actions validates schema parity and PII rules, enforces documentation drift checks, builds `dist/`, and publishes to GitHub Pages on `main`.

## Generated Documents

- [English ATS CV](docs/cv-en.md)
- [Italian ATS CV](docs/cv-it.md)
- [3-Layer Architecture Stack Specification](docs/architecture-stack.md)

> Do not edit files in `docs/` manually. Update `src/data/cv.json` and run `npm run docs:generate`.

## Repository Structure

```text
.
├── .agents/skills/          # AI agent workflows (update-cv, audit-portfolio)
├── .github/workflows/       # CI validation & GitHub Pages deployment
├── docs/                    # Generated ATS resumes and stack specification
├── scripts/
│   ├── validate-data.mjs    # Schema, EN/IT parity, PII, and targetId checks
│   ├── generate-docs.mjs    # Deterministic Markdown generator (--check for drift)
│   └── build.mjs            # Tailwind v4 build + dist/ verification
├── src/
│   ├── assets/              # avatar.svg, favicon.svg, qr-code.svg, og-image.*
│   ├── data/cv.json         # Single Source of Truth (EN / IT)
│   ├── js/                  # Modular vanilla ES modules
│   ├── styles/main.css      # Tailwind v4 theme, reduced-motion & print A4 rules
│   ├── index.html
│   ├── 404.html
│   ├── robots.txt
│   └── sitemap.xml
├── AGENTS.md                # Repository engineering rules
├── LICENSE
└── package.json
```

## Local Development

### With Docker (no local Node.js required)

Uses `node:22-bookworm-slim` to match GitHub Actions (`ubuntu-latest`) glibc for `@tailwindcss/oxide`.

```powershell
# Install dependencies
docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm ci

# Validate data, verify docs match cv.json, and build dist/
docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm run check

# Regenerate docs/ after editing src/data/cv.json
docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm run docs:generate

# Preview built site locally (Python 3)
py -m http.server 4173 --directory dist
```

### With native Node.js 22+

```bash
npm ci
npm run check
npm run docs:generate
```

## Deployment

Merging `develop` into `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which validates `src/data/cv.json`, checks docs drift, compiles `dist/`, and deploys directly to GitHub Pages.

Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

## License

Released under the [MIT License](LICENSE).
