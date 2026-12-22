# Report di Revisione & Incongruenze (`develop` — Iterazione 2)

Revisione finale dopo l'integrazione delle skill confermate in `skill_complementari.md` e la risoluzione di tutti i punti a bassa priorità emersi nell'Iterazione 1.

---

## 1. Verifiche Eseguite & Esiti (Iterazione 2)

| Controllo | Esito | Dettaglio |
| --- | :---: | --- |
| Validazione schema, parità EN/IT, no-PII, `targetId` (`npm run validate`) | ✅ PASS | 0 errori (`birthDate` assente, nessun backtick, nessun leak IT in EN). |
| Drift check `docs/` + `src/assets/og-image.svg` (`npm run docs:check`) | ✅ PASS | Tutti i 4 file generati risultano allineati a `src/data/cv.json`. |
| Build statica Tailwind v4 + font self-hosted (`npm run build`) | ✅ PASS | `dist/assets/styles.css` (39.9 KB), 3 variable font `.woff2` (`88 KB` totali), 0 dipendenze Google Fonts. |
| Font caricati & richieste esterne (Chrome CDP) | ✅ PASS | `Plus Jakarta Sans`, `Space Grotesk`, `Syne` tutti `loaded`; `externalGoogleFontRequests: []`. |
| Console browser (Chrome CDP) | ✅ PASS | `0` errori console, `0` warning console. |
| Copertura skill confermate & esclusioni | ✅ PASS | `36 / 36` tecnologie X-Ray (`missing: []` per `TruffleHog`, `Cosign`, `Terraform`, `RabbitMQ`, `PostgreSQL`, `JMeter`, `Drone CI`, `Azure DevOps`, `Prometheus`, `gRPC`); **nessun residuo `ZFS`**. |
| Contrasto WCAG (Audit Python) | ✅ PASS | `white` su `#007c62` = **5.17:1 AA**; `white` su `#00644f` = **7.15:1 AAA**; `charcoal` su `#ffd152` = **12.45:1 AAA**; `teal-text` = **6.69:1 AA**; `coral-text` = **5.44:1 AA**; `amber-text` = **6.07:1 AA**. |
| Mobile reale `390×844` (emulazione CDP) | ✅ PASS | `scrollWidth: 390 === innerWidth: 390`, nessun clipping o overflow. |
| Vista stampa A4 (`@media print`) | ✅ PASS | **2 pagine A4** sia in EN (`141.9 KB`) che in IT (`142.3 KB`); dettaglio inglese completo presente; zero `ZFS`. |
| Allineamento visivo card `L0 / L1 / L2` in modalità `ALL` | ✅ PASS | Le 3 card sono ora perfettamente allineate in alto (`qa4-xray-en.png`). |
| Preview locale | ✅ PASS | Attiva su `http://127.0.0.1:4173/` (`dist/`). |

---

## 2. Punti dell'Iterazione 1 Risolti in Questa Iterazione

1. **Integrazione selettiva di tutte le skill confermate (`skill_complementari.md`):**
   - `L0 · Core`: aggiunti/arricchiti `Linux/systemd` (`strace`, `perf`, `tcpdump`, `ss`), `JPA/Hibernate`, `Maven/Gradle`, `JUnit/Mockito/Testcontainers`, `EF Core`, `NuGet`, `xUnit/NUnit`, `Poetry/uv`, `Node.js & TypeScript`, `gRPC/Protobuf`, `OpenAPI/Swagger/AsyncAPI`, `MQTT/Zigbee/Z-Wave/Matter`.
   - `L1 · Platform`: aggiunti/arricchiti `Docker Compose`, `Azure DevOps Pipelines`, `Drone CI`, `Cosign/Sigstore`, `SBOM (Syft/Grype)`, `TruffleHog` (no GHAS/CodeQL), `Trivy`, `CrowdStrike`, `Prometheus/Alertmanager`, `Loki/ELK/OpenSearch`, `JMeter`.
   - `L2 · Cloud`: aggiunti/arricchiti `NGINX Ingress/Traefik/Envoy`, `Istio/Linkerd`, `Caddy/HAProxy`, `Terraform` (Homelab), `Azure Bicep/ARM`, `Azure Key Vault/ACR/App Insights/Monitor/Entra ID/Durable Functions/Logic Apps/Blob Storage`, `OCIR`, `External Secrets Operator`, `RabbitMQ`, `PostgreSQL`, `Microsoft SQL Server`.
   - Rimosso `ZFS` ovunque perché non confermato nella checklist.
   - Aggiunti pattern architetturali (`CQRS`, `Event Sourcing`, `Outbox`, `Saga`) in esperienza WBA e skill matrix.
2. **Self-hosting variable fonts:** rimosse completamente le chiamate a `fonts.googleapis.com` e `fonts.gstatic.com` da `index.html` e `404.html`; copiati i 3 `.woff2` latin da `@fontsource-variable/*` in `dist/assets/fonts/` durante la build.
3. **Upgrade contrasto teal header (`#00a885` → `#007c62`, `#00644f`):** anche i testi piccoli bianchi sull'header superano ora la soglia **WCAG AA (5.17:1)**; palette sincronizzata su `favicon.svg` e `og-image.svg/.png`.
4. **Generazione automatica `src/assets/og-image.svg`:** integrata in `scripts/generate-docs.mjs` e verificata in CI tramite `npm run docs:check`.
5. **Fallback preciso Popover non-Chromium:** `setupPopoverPositioning()` calcola posizione e clamping rispetto a `#btn-contacts-top` quando `position-area` non è supportata (`<= 25` righe).
6. **Aggiornamento GitHub Actions (zero warning deprecazione Node 20):** aggiornati `actions/checkout@v7`, `actions/setup-node@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`.

---

## 3. Note Residue / Cosa Monitorare

- **Rasterizzazione `og-image.png`:** `src/assets/og-image.svg` ora si aggiorna e viene controllato automaticamente da `docs:check`, mentre `src/assets/og-image.png` (necessario per LinkedIn/X/OpenGraph) viene rigenerato manualmente via Chrome headless quando cambiano nome, ruolo o metriche principali. Se vuoi in futuro renderlo 100% automatico in CI, si può aggiungere un passo dedicato con Playwright/resvg.
- **Note sul tooling locale:** il server MCP `chrome_devtools` non era esposto al browser subagent in questa sessione; l'anteprima locale è stata aperta direttamente nel browser Windows da `http://127.0.0.1:4173/`.
- **Coerenza futura della stampa A4:** ora il CV stampabile è molto denso e sta comunque esattamente in **2 pagine A4**; prima di aggiungere nuove voci corpose in `cv.json`, verifica di restare entro 2 pagine.

---

## 4. Checklist Pre-Merge (`develop` → `main`)

- [ ] Verificare visivamente l'anteprima locale su `http://127.0.0.1:4173/` (EN/IT, X-Ray, Classic CV, stampa PDF).
- [ ] Confermare se rimuovere i file temporanei di lavoro `skill_complementari.md` e `incogruenze.md` dalla root prima del merge su `main`.
- [ ] Su GitHub: **Settings → Pages → Build and deployment → Source** → selezionare **GitHub Actions**.
- [ ] Aprire PR da `develop` verso `main`, verificare CI verde, fare merge e controllare `Deploy GitHub Pages`.
- [ ] Dopo il deploy su `https://pasmimmo.github.io/`, verificare l'anteprima social con OpenGraph / LinkedIn Post Inspector.
