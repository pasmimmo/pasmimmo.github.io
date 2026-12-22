# Report di Revisione & Incongruenze (`develop`)

Revisione tecnica, visiva, editoriale e di sicurezza eseguita al termine dell'iterazione di riorganizzazione su branch `develop` (come senior reviewer indipendente).

---

## 1. Verifiche Eseguite & Esiti

| Controllo | Esito | Dettaglio |
| --- | :---: | --- |
| Validazione schema, parità EN/IT, no-PII, `targetId` (`npm run validate`) | ✅ PASS | 0 errori (`birthDate` rimosso, nessuna stringa con backtick, nessun leak IT in EN). |
| Drift check documentazione generata (`npm run docs:check`) | ✅ PASS | `docs/cv-en.md`, `docs/cv-it.md`, `docs/architecture-stack.md` sincronizzati con `src/data/cv.json`. |
| Build statica Tailwind v4 CLI (`npm run build` in `node:22-bookworm-slim`) | ✅ PASS | `dist/assets/styles.css` (39.3 KB minificato), zero riferimenti a `cdn.tailwindcss.com`, zero override di `console.warn`. |
| Console browser (Chrome CDP headless) | ✅ PASS | `0` errori console, `0` warning console. |
| Interactive X-Ray (`L0`, `L1`, `L2`, `ALL`, filtri, accordion, hash) | ✅ PASS | Hash `#L0/#L1/#L2/#ALL`, `aria-pressed`, `aria-valuetext` e conteggi filtrati (`Sisal` 17, `WBA` 10, `Homelab` 6, `ALL` 30) corretti. |
| Popover `Contact` (Popover API + CSS Anchor Positioning) | ✅ PASS | Apertura/chiusura nativa verificata, allineato a destra del bottone trigger e dentro il viewport. |
| Switch lingua `EN ↔ IT` | ✅ PASS | Default `en`, `<html lang>` aggiornato, traduzioni complete. |
| Vista `Classic CV` & milestone `2019` | ✅ PASS | Link `section-education` funzionante; *Education* mostra solo la Laurea; toggle *Executive/Tech Lead* attivo; QR code caricato (`300px`). |
| Vista stampa A4 (`@media print`) | ✅ PASS | Entrambe le lingue generano **esattamente 2 pagine A4**; dettaglio completo inglese (`C2 Reading · C1 Writing · B1 Speaking`) presente e non troncato; skill 100% da `cv.json`. |
| Mobile reale `390×844` (emulazione CDP) | ✅ PASS | `scrollWidth: 390 === innerWidth: 390`, `overflowers: []`. |
| Pagina `404.html` & `og-image.png` (`1200×630`) | ✅ PASS | Stile editoriale coerente e link `/` valido; card OG bilanciata e leggibile. |

---

## 2. Problemi Rilevati e Già Risolti in Questa Iterazione

1. **Taglio verticale pannello overview X-Ray (desktop):** `lg:h-[520px]` + `overflow-y-auto` tagliava i chip inferiori in modalità `ALL` e `L0`. Risolto passando a `lg:min-h-[520px]` con crescita naturale del card.
2. **Contrasto badge ruolo nell'header (`poster-yellow` su `poster-teal` = 2.09:1):** falliva WCAG AA. Risolto con pill ad alto contrasto (`bg-poster-yellow text-poster-charcoal`, **12.45:1 AAA**).
3. **Contrasto `white` su `poster-teal-dark` (`#01876b` = 4.49:1):** leggermente sotto la soglia 4.5:1 AA. Scurito a `#017a60` (> 4.9:1 AA).
4. **Flash del bottone `ALL` al caricamento diretto `#L0`:** causato da `transition-all` e classe attiva hardcoded in HTML. Risolto con `transition-colors` e stato iniziale neutro gestito da JS.
5. **Allineamento verticale card `L0 · Core` nel riepilogo `ALL`:** nei `<button>` inside CSS Grid, `L0 · Core` risultava centrata verticalmente rispetto a `L1` e `L2`. Aggiunto `flex flex-col items-start justify-start`.
6. **Card centrale `og-image.svg`:** testo leggermente stretto verso il bordo destro; ridotto font-size delle 3 card da `19px` a `17px` e rigenerato `og-image.png`.
7. **Titolo `h1` su due righe a 1280px:** ridimensionato leggermente (`lg:text-[2.45rem] sm:whitespace-nowrap`) così `Domenico Pascucci` sta su una riga singola su desktop.

---

## 3. Incongruenze Residue / Scelte da Valutare

### Priorità Bassa (Miglioramenti Futuri)
- **Self-hosting font vs Google Fonts:** `src/index.html` e `src/404.html` caricano `Plus Jakarta Sans`, `Space Grotesk` e `Syne` da `fonts.googleapis.com`. Funziona bene ed è veloce, ma self-hostare i `.woff2` ridurrebbe dipendenze esterne e richieste verso terze parti (utile per privacy/GDPR e performance offline).
- **Contrasto titolo bianco sullo sfondo verde `#00a885`:** `white` su `#00a885` ha ratio `3.03:1` (valido come **AA-large** per l'`h1` grande, ma borderline per testi piccoli come *"Hello, I'm"* / *"also known as"*). Se vuoi conformità **AAA/AA piena** anche sulle micro-etichette dell'header, valuta di scurire leggermente lo sfondo teal (es. `#007a60` o `#008065`).
- **Rigenerazione `og-image.png` non automatizzata:** `src/assets/og-image.png` è stato generato da `src/assets/og-image.svg` via Chrome headless. Se in futuro modifichi ruolo o metriche principali in `cv.json`, dovrai aggiornare anche `og-image.svg` e rigenerare il PNG (non è ancora coperto da CI).
- **Fallback CSS Anchor Positioning su browser non-Chromium:** la Popover API è supportata (con fallback JS leggero), mentre `@supports (position-area: ...)` è oggi pienamente supportata solo su Chromium/Safari recenti; su Firefox più datati il popover cade sul posizionamento fisso in alto a destra (`top: 4.5rem; right: 1.25rem`), funzionante ma meno preciso rispetto al trigger.
- **Impatto/numeri di `experience` in stampa:** in `src/js/render-print.js` i risultati quantificabili e le responsabilità sono ottimamente su 2 pagine A4, ma l'aggiunta di molte nuove skill da `skill_complementari.md` potrebbe spingere la stampa verso una 3ª pagina — ricontrollare `qa-print-en.pdf` / `qa-print-it.pdf` dopo ogni aggiornamento di contenuto.
- **Note sul tooling locale:** il server MCP `chrome_devtools` non era esposto al browser subagent in questa sessione; i test interattivi e gli screenshot sono stati eseguiti con Chrome headless + CDP diretto. Se vuoi usare il browser subagent in futuro, verifica `chrome://inspect/#remote-debugging` e la configurazione del plugin Chrome DevTools.

### Contenuti & Legacy in Sospeso (da confermare in `skill_complementari.md`)
- Nel vecchio `cv_canonico.md` comparivano queste tecnologie **non presenti** in `cv-data.js` (quindi lasciate momentaneamente fuori da `src/data/cv.json` finché non confermi):
  - `Drone CI`
  - `Azure DevOps Pipelines`
  - `RabbitMQ`
  - `Microsoft SQL Server`
- In `docs/architecture-stack.md` e `src/data/cv.json`, **Trivy** e **CrowdStrike** compaiono tra i `tools` di Alten/Sisal, ma non hanno ancora una scheda dedicata nel livello `L1 · Platform` dello stack X-Ray. Valuta se aggiungerli come voci esplicite in `layers.L1.technologies` (insieme alle voci che segnerai con `x` in `skill_complementari.md`).
- Verifica se `C / C++` o `Node.js` (citati solo marginalmente) meritano di entrare in `L0 · Core` o restare fuori per mantenere il focus senior.

---

## 4. Checklist Pre-Merge (`develop` → `main`)

- [ ] Compilare `skill_complementari.md` mettendo una `x` sulle skill da integrare in `src/data/cv.json` (poi rigenerare `docs/` con `npm run docs:generate`).
- [ ] Confermare se vuoi scurire leggermente il teal di sfondo dell'header o aggiungere `Trivy` / `CrowdStrike` tra le tecnologie `L1 · Platform`.
- [ ] Decidere se rimuovere i due file di lavoro temporanei (`skill_complementari.md` e `incogruenze.md`) prima del merge su `main` per mantenere la root pulita.
- [ ] Su GitHub: **Settings → Pages → Build and deployment → Source** → impostare **GitHub Actions** (indispensabile per il workflow `.github/workflows/deploy.yml`).
- [ ] Aprire PR da `develop` verso `main`, verificare il passaggio di `CI`, fare merge e verificare `Deploy GitHub Pages`.
- [ ] Dopo il deploy, testare l'anteprima social di `https://pasmimmo.github.io/` (LinkedIn Post Inspector / OpenGraph debugger) per confermare il rendering di `og-image.png`.
