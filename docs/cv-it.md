<!-- Generated from src/data/cv.json by scripts/generate-docs.mjs. Do not edit manually. -->

# Domenico Pascucci (@pasmimmo)
**Technical Architect & DevSecOps Specialist**  
Email: [pasmimmo@gmail.com](mailto:pasmimmo@gmail.com) | LinkedIn: [linkedin.com/in/pasmimmo](https://linkedin.com/in/pasmimmo/) | GitHub: [github.com/pasmimmo](https://github.com/pasmimmo) | Portfolio: [pasmimmo.github.io](https://pasmimmo.github.io)

---

## Profilo Professionale

Technical Architect e DevSecOps Specialist focalizzato su architetture Cloud Native ad alto throughput, CI/CD enterprise, GitOps e sicurezza applicativa shift-left. Ha guidato team di ingegneria fino a 13 sviluppatori, standardizzato pipeline per oltre 4.500 repository e conseguito ottimizzazioni FinOps misurabili (fino al 30% di riduzione dei costi computazionali). Unisce ownership di governance e compliance regolatoria a una profonda competenza backend e di troubleshooting di piattaforma.

---

## Esperienza Professionale

### DevSecOps & Platform Engineer | Alten Italia · Cliente: Sisal (Flutter SEA)
*08/2025 – Presente | Remoto / Milano | 4.500+ repository su GitHub Enterprise · 20–30 nodi OKE*

Ingegneria di piattaforma e governance shift-left per un'organizzazione GitHub Enterprise con oltre 4.500 repository nel settore gaming regolamentato ADM.

- **Cluster OKE & Runner Effimeri (ARC):** Gestione dei cluster Oracle OKE Dev/Prod (20–30 nodi) dedicati a pod Actions Runner Controller per workload Java, .NET, Python, Node.js e Go insieme a OCIR, Redis e tool di osservabilità.
- **Mobile CI su Orka:** Configurazione di runner macOS virtualizzati su bare-metal Orka per pipeline automatizzate iOS, Android e Unity.
- **GitHub Actions Modulare & GitOps:** Sviluppo di reusable workflow, composite action e matrici di dispatch; patching automatico dei manifest Helm/Kustomize riconciliati via ArgoCD con Ingress e service mesh.
- **AppSec Shift-Left & Supply Chain:** Applicazione di Quality Gate SonarQube a 3 livelli (Bronze/Silver/Gold) su New Code, Veracode Firewall su Nexus Pro, firma Cosign, SBOM (Syft/Grype), TruffleHog, Trivy e CrowdStrike.
- **Compliance SBAI, Segreti & Osservabilità:** Automazione di log immutabili e checksum per gli audit ADM; gestione ESO/Sealed Secrets/OCI Vault, Backstage, Prometheus/Alertmanager, Loki/OpenSearch, InfluxDB e Grafana.

**Impatto Misurato:**
- -27% tempo ciclo CI parallelizzando test, analisi SonarQube, scansioni Veracode e build Docker.
- -60% LoC licenziate SonarQube e +70% velocità di estrazione sostituendo vecchi script su VM con workflow schedulati su InfluxDB e dismissione automatica dei progetti temporanei.

### Technical Architect & Tech Project Lead | Magma S.r.l. · Cliente: Walgreens Boots Alliance (WBA)
*03/2021 – 08/2025 | Remoto | Throughput di picco fino a ~3.000 TPS*

Progettazione di architetture Cloud Native event-driven su Microsoft Azure a supporto della supply chain di oltre 9.000 farmacie, guidando 2 team ingegneristici (13 sviluppatori).

- **Leadership Tecnica Multi-Team:** Coordinamento del team Java/Spring Boot (6 dev: libreria condivisa CloudMessage, JPA/Hibernate, connettori Cosmos DB, autenticazione) e del team C#/.NET (7 dev: funzioni serverless, EF Core, middleware, framework utility).
- **Governance Architetturale & Pattern Distribuiti:** Ownership di architetture di riferimento (CQRS, Event Sourcing, Outbox/Saga), PoC, roadmap di delivery, provisioning Azure Bicep/ARM, test di carico JMeter e audit enterprise internazionali.
- **Middleware Core di Disaccoppiamento:** Architettura e rilascio da zero di 3 middleware: bridge Service Bus ⇄ EventHub, conversione bidirezionale SOAP ⇄ REST e connettore reattivo Cosmos DB Change Feed ⇄ Service Bus.
- **Modernizzazione Runtime & Escalation L3:** Upgrade Blue/Green a zero downtime (Java 8→11→17, .NET Core 3→6→8) via Azure DevOps Pipelines ed escalation tecniche L3 dirette verso Microsoft Engineering su difetti AKS/JVM e SDK Service Bus.

**Impatto Misurato:**
- -30% costi computazionali migrando 23–25 repliche Spring Boot verso 19 istanze serverless C#/.NET Isolated (pre-warming e tuning scale-out).
- -10% costi cluster grazie ad autoscaling event-driven KEDA su AKS e taratura dei probe di salute.
- -15% costi ambienti non-prod tramite adozione di Azure Spot Instances per il secondo ambiente dev/test.

### Algorithm Engineer | ACT Operations Research IT S.r.l. · Cliente: Cod19 (Piattaforma Ospedaliera Emergenza)
*09/2020 – 02/2021 | Lomazzo (CO) / Remoto | Monitoraggio regionale e reparti ospedalieri*

Sviluppo di servizi backend in Python e modelli predittivi su serie temporali per Cod19, piattaforma di supporto decisionale per anticipare la saturazione dei reparti Covid-19.

- **Backend di Modellazione Predittiva:** Implementazione di algoritmi time-series in Python per stimare la durata delle degenze e i picchi di terapia intensiva con medici e ricercatori operativi.
- **REST API & Persistenza:** Progettazione di REST API supportate da database relazionali (MySQL, SQLite) per ingestione e aggregazione dei dati clinici.

**Impatto Misurato:**
- Rilascio di modelli predittivi adottati dai reparti ospedalieri per pianificare i picchi di saturazione.

### Software & ML Engineer | Università degli Studi di Salerno · Cliente: Bandi Europei PICO-E-PRO & PACIB (Dip. Farmacia)
*07/2019 – 03/2020 | Fisciano (SA) | Pipeline distribuite di calcolo scientifico*

Contributo a bandi europei competitivi di ricerca applicata (PICO-E-PRO e PACIB), unendo deep learning per analisi anomalie e calcolo distribuito asincrono.

- **Deep Learning & Visione Artificiale:** Sviluppo di reti neurali convoluzionali (CNN) in Python/TensorFlow per il rilevamento di anomalie biomediche e industriali.
- **Pipeline di Calcolo Asincrona:** Progettazione di un layer distribuito per il calcolo di pannelli proteici orchestrato tramite code asincrone per il Dipartimento di Farmacia.

**Impatto Misurato:**
- Parallelizzazione del calcolo di biomarcatori proteici tramite code asincrone disaccoppiate.

---

## Competenze Tecniche

- **Kubernetes, Mesh & GitOps:** AKS, OKE, ArgoCD, Helm, Kustomize, KEDA, NGINX/Traefik/Envoy, Istio/Linkerd
- **CI/CD & IaC:** GitHub Actions (4.500+ repo), ARC, Orka, Azure DevOps, Drone CI, Terraform, Bicep/ARM
- **AppSec & Supply Chain:** Veracode (SAST/SCA/Firewall), SonarQube, Nexus Pro, Cosign, SBOM, TruffleHog, Trivy, CrowdStrike, SBAI, ESO/Vault/Key Vault
- **Cloud & Sistemi:** Azure (Functions, Durable, Logic Apps, APIM, ACR, Entra ID, Monitor), OCI/OCIR, Docker Compose, Proxmox VE, Linux/systemd
- **Backend, API & Edge:** Java (Spring Boot, JPA), C# (.NET 8, EF Core), Python (Poetry/uv), Node/TS, Go, Bash, gRPC, OpenAPI, ESPHome (MQTT/Zigbee/Matter)
- **Messaging, Dati & Osservabilità:** Service Bus (~3.000 TPS), EventHub, RabbitMQ, Cosmos DB, PostgreSQL, SQL Server, Redis, Prometheus, Loki/OpenSearch, InfluxDB, Grafana
- **Architettura, QA & FinOps:** Team Lead (13 dev), CQRS/Event Sourcing, Outbox/Saga, JMeter, JUnit/xUnit/Testcontainers, FinOps (-30%), Escalation Microsoft L3

---

## Progetti Personali, Homelab & IoT

### Infrastruttura Homelab Self-Hosted
Ambiente bare-metal su Proxmox VE predisposto con Terraform, Docker Compose, reverse proxy, ingress zero-trust e SSO federato OIDC.

- Hypervisor Proxmox VE (Type-1) con isolamento su VM e container LXC gestiti tramite Terraform.
- Stack Docker Compose dietro reverse proxy Caddy / Traefik / HAProxy.
- Rete mesh Tailscale (WireGuard) e Cloudflare Tunnels per zero porte WAN aperte.
- Storage NFS dedicato per volumi container persistenti e backup.
- Identity provider OIDC centralizzato (Pocket ID) per Home Assistant (MQTT, Zigbee, Z-Wave, Matter), Immich e Vikunja.

### SmartDisplay — IoT & Edge Bare-Metal — [github.com/pasmimmo/SmartDisplay](https://github.com/pasmimmo/SmartDisplay)
Riscrittura completa del firmware ESPHome per display circolare ESP32-S3 da 1.28", migrato da cloud proprietario chiuso a integrazione locale in Home Assistant.

- Display IPS SPI pilotato a 80 MHz via DMA con rendering LVGL 8 a 30 FPS.
- Power gating hardware dell'amplificatore audio I2S (GPIO46) che azzera il fruscio in idle risparmiando ~20 mA.
- Ring-buffer circolare in memoria per gestione allarmi con priorità LIFO.
- Passive BLE Proxy integrato per telemetria Bluetooth senza saturare il Wi-Fi.

---

## Formazione & Lingue

- **Laurea in Informatica** — Università degli Studi di Salerno (2019)
- **Italiano:** Madrelingua — Lingua nativa
- **Inglese:** Livello Professionale Tecnico — Lettura C2 · Scrittura C1 · Parlato B1 — meeting internazionali quotidiani, documentazione tecnica e vendor escalation
