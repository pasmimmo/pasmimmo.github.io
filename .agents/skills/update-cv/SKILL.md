---
name: update-cv
description: >-
  Use this skill when updating experiences, technologies, STAR stories, homelab
  projects, languages, education, or UI copy in pasmimmo.github.io. Keeps EN/IT
  locales synchronized, enforces PII rules, and regenerates derived Markdown docs.
---

# Update CV Skill

## Procedure

1. **Edit the Single Source of Truth only:**
   - Update `src/data/cv.json` for both `en` and `it` locales.
   - Maintain identical structure, array lengths, `id`s, layer codes (`L0`, `L1`, `L2`), and `ui` keys across both locales.
   - Do **not** include PII fields (`birthDate`, `phone`, `address`).
   - Do **not** embed raw Markdown backticks in string values or leak Italian text into `en`.
   - Keep copy crisp: `narrative` = context (1–2 sentences), `responsibilities` = ownership, `quantifiableResults` = measured impact.

2. **Regenerate derived Markdown docs:**
   - Native Node: `npm run docs:generate`
   - Docker fallback:
     ```powershell
     docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm run docs:generate
     ```
   - Never edit `docs/cv-en.md`, `docs/cv-it.md`, or `docs/architecture-stack.md` manually.

3. **Run full validation and build:**
   - Native Node: `npm run check`
   - Docker fallback:
     ```powershell
     docker run --rm -v "${PWD}:/work" -w /work node:22-bookworm-slim npm run check
     ```

4. **Spot-check output:**
   - Confirm `validate`, `docs:check`, and `build` all exit with code `0`.
   - Preview `dist/` in a browser (`py -m http.server 4173 --directory dist`) and check both EN and IT views plus Print A4 pagination (target: 2 pages max).
