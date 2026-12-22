<!-- Generated from src/data/cv.json by scripts/generate-docs.mjs. Do not edit manually. -->

# Domenico Pascucci (@pasmimmo)
**Technical Architect & DevSecOps Specialist**  
Email: [pasmimmo@gmail.com](mailto:pasmimmo@gmail.com) | LinkedIn: [linkedin.com/in/pasmimmo](https://linkedin.com/in/pasmimmo/) | GitHub: [github.com/pasmimmo](https://github.com/pasmimmo) | Portfolio: [pasmimmo.github.io](https://pasmimmo.github.io)

---

## Professional Summary

Technical Architect and DevSecOps Specialist focused on high-throughput Cloud Native systems, enterprise CI/CD, GitOps, and shift-left application security. Led engineering teams of up to 13 developers, standardized delivery pipelines across 4,500+ repositories, and delivered measurable FinOps reductions (up to 30% lower compute cost). Combines governance and regulatory compliance ownership with deep backend and platform troubleshooting expertise.

---

## Professional Experience

### DevSecOps & Platform Engineer | Alten Italia (Client: Sisal (Flutter SEA))
*08/2025 – Present | Remote / Milan, Italy | 4,500+ GitHub Enterprise repositories · 20–30 OKE nodes*

Platform engineering and shift-left governance for a GitHub Enterprise organization exceeding 4,500 repositories in a strictly regulated gaming market (ADM).

- **OKE Clusters & Ephemeral Runners (ARC):** Operate Dev/Prod Oracle OKE clusters (20–30 nodes) hosting Actions Runner Controller pods for Java, .NET, Python, Node.js, and Go workloads alongside platform services (Redis, InfluxDB).
- **Mobile CI on Orka:** Configure macOS bare-metal virtualized runners via Orka for automated iOS, Android, and Unity build pipelines.
- **Modular GitHub Actions & GitOps:** Build reusable workflows, composite actions, and matrix dispatchers; automate Helm/Kustomize manifest patching reconciled by ArgoCD.
- **Shift-Left AppSec & Supply Chain:** Enforce three-tier SonarQube Quality Gates (Bronze/Silver/Gold) on New Code, self-service debt remediation workflows, and Veracode Firewall upstream of Nexus Pro.
- **SBAI Compliance & IDP Tooling:** Automate immutable build logs and cryptographic checksums for ADM audits; maintain Backstage catalogs, Grafana KPI dashboards, and Go/Python/Bash helper tools.

**Measured Impact:**
- -27% CI cycle time by parallelizing tests, SonarQube analysis, Veracode scans, and Docker builds.
- -60% SonarQube licensed LoC and +70% extraction speed by replacing legacy VM scripts with scheduled InfluxDB workflows and automated temporary project cleanup.

### Technical Architect & Tech Project Lead | Magma S.r.l. (Client: Walgreens Boots Alliance (WBA))
*03/2021 – 08/2025 | Remote | Peak throughput up to ~3,000 TPS*

Designed Cloud Native, event-driven integration architectures on Microsoft Azure supporting supply-chain operations across 9,000+ pharmacies, leading 2 engineering teams (13 developers).

- **Multi-Team Technical Leadership:** Led the Java/Spring Boot team (6 devs: shared CloudMessage library, Cosmos DB connectors, auth) and the C#/.NET team (7 devs: serverless functions, middleware, utility frameworks).
- **Architecture Governance & Audits:** Owned reference architectures, PoCs, delivery roadmaps, obsolescence mitigation plans, and international enterprise audit reviews.
- **Core Decoupling Middlewares:** Architected 3 middlewares from scratch: Service Bus ⇄ EventHub bridge, bidirectional SOAP ⇄ REST conversion layer, and Cosmos DB Change Feed ⇄ Service Bus streaming connector.
- **Runtime Modernization & L3 Escalations:** Executed zero-downtime Blue/Green upgrades (Java 8→11→17, .NET Core 3→6→8) and led direct L3 troubleshooting escalations with Microsoft Engineering on AKS/JVM and Service Bus SDK defects.

**Measured Impact:**
- -30% compute cost by refactoring 23–25 Spring Boot replicas into 19 serverless C#/.NET Isolated instances (pre-warming and scale-out tuning).
- -10% cluster cost via event-driven KEDA autoscaling on AKS and tuned health probes.
- -15% non-prod cost by adopting Azure Spot Instances for the secondary dev/test environment.

### Algorithm Engineer | ACT Operations Research IT S.r.l. (Client: Cod19 (Hospital Emergency Platform))
*09/2020 – 02/2021 | Lomazzo (CO), Italy / Remote | Regional monitoring and hospital wards*

Built Python backend services and time-series forecasting models for Cod19, a clinical decision-support platform helping hospitals anticipate Covid-19 ward capacity.

- **Predictive Modeling Backend:** Implemented time-series algorithms in Python estimating patient stay durations and ICU saturation peaks alongside clinical and OR teams.
- **REST APIs & Persistence:** Designed REST APIs backed by relational storage (MySQL, SQLite) for structured clinical data ingestion and aggregation.

**Measured Impact:**
- Delivered predictive saturation models used by hospital departments during pandemic surge planning.

### Software & ML Engineer | University of Salerno (Client: EU Research Grants PICO-E-PRO & PACIB (Dept. of Pharmacy))
*07/2019 – 03/2020 | Fisciano (SA), Italy | Distributed scientific computing pipelines*

Contributed to competitive European applied research grants (PICO-E-PRO and PACIB), combining deep learning anomaly detection with distributed asynchronous compute.

- **Deep Learning & Computer Vision:** Developed Convolutional Neural Networks (CNN) in Python/TensorFlow for biomedical and industrial anomaly detection.
- **Asynchronous Compute Pipeline:** Engineered a distributed protein panel calculation layer orchestrated through asynchronous message queues for the Department of Pharmacy.

**Measured Impact:**
- Parallelized protein biomarker computation via decoupled asynchronous worker queues.

---

## Technical Skills

- **Kubernetes & GitOps:** K8s, OKE (Oracle), AKS (Azure), ArgoCD, Helm, Kustomize, KEDA
- **CI/CD & Automation:** GitHub Actions (4,500+ repos, Reusable & Composite), ARC, Orka (macOS CI)
- **AppSec & Governance:** Veracode (SAST/SCA & Firewall), SonarQube Quality Gates, Nexus Pro, OCI Vault, Sealed Secrets, SBAI
- **Cloud & Virtualization:** Microsoft Azure (Functions, APIM, AKS, Spot), Oracle Cloud (OCI, OKE), Docker, Proxmox VE
- **Backend & Edge:** Java (8→11→17, Spring Boot), C# (.NET 8 Isolated), Python, Go, Bash, ESPHome (ESP32-S3)
- **Messaging & Data:** Azure Service Bus (~3,000 TPS), EventHub, Cosmos DB (Change Feed), Redis, InfluxDB, Grafana
- **Leadership & FinOps:** Technical Architecture, Team Lead (13 devs), FinOps (-30% compute cost), L3 Vendor Escalations (Microsoft)

---

## Personal Projects, Homelab & IoT

### Self-Hosted Homelab Infrastructure
Bare-metal Proxmox VE environment engineered with network segmentation, shared NAS storage, zero-trust ingress, and federated OIDC SSO.

- Proxmox VE (Type-1) hypervisor isolating services across VMs and LXC containers with ZFS snapshots.
- Tailscale (WireGuard) mesh backbone for remote administration with zero open WAN ports.
- Cloudflare Tunnels for outbound TLS zero-trust web exposure.
- Dedicated NFS storage supporting persistent container volumes and backups.
- Centralized OIDC identity provider (Pocket ID) protecting Home Assistant, Immich, and Vikunja.

### SmartDisplay — IoT & Bare-Metal Edge — [github.com/pasmimmo/SmartDisplay](https://github.com/pasmimmo/SmartDisplay)
Full ESPHome firmware rewrite for a 1.28" circular ESP32-S3 display, migrating from closed proprietary cloud software to local Home Assistant integration.

- IPS SPI display driven at 80 MHz with DMA rendering LVGL 8 at 30 FPS.
- Hardware power gating on the I2S audio amp (GPIO46) eliminating idle hiss and saving ~20 mA.
- Circular in-memory ring buffer managing alarms with LIFO prioritization.
- Passive BLE Proxy collecting Bluetooth telemetry without saturating Wi-Fi.

---

## Education & Languages

- **B.Sc. in Computer Science** — University of Salerno (2019)
- **Italian:** Native — Mother tongue
- **English:** Professional Working Proficiency — C2 Reading · C1 Writing · B1 Speaking (daily international meetings, technical documentation, and vendor escalations)
