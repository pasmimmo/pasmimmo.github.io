# Skill & Tecnologie Complementari — Checklist di Conferma

Elenco di skill e tecnologie complementari che potresti aver usato nei tuoi progetti (Sisal/Flutter SEA, WBA, ACT, UniSA o Homelab) ma che al momento **non** sono ancora inserite in `src/data/cv.json` (oppure erano presenti solo nei vecchi documenti Markdown).

Metti una **`x`** nella colonna **Conferma (x)** per ogni tecnologia che conosci/usi e vuoi includere nel CV e nello stack interattivo. Puoi aggiungere note brevi se vuoi specificare il cliente o il livello.

> **Nota:** Le voci marcate con `*(già nei vecchi .md)*` erano presenti nel vecchio `cv_canonico.md` ma non in `cv-data.js`: confermale se vuoi reintrodurle.

---

## 1. CI/CD, GitHub Enterprise & Artifact Registry

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| Drone CI *(già nei vecchi .md)* | X |
| Azure DevOps Pipelines *(già nei vecchi .md)* | X |
| GitHub Enterprise Server / Cloud Admin | |
| GitHub Advanced Security (GHAS / CodeQL / Secret Scanning) | X MA CON TRUFFLE HOG|
| Dependabot / Renovate | |
| Harbor / Artifactory / GitHub Packages | NEXUS PRO|
| GitHub Actions OIDC (federazione keyless verso cloud) | |

---

## 2. Infrastructure as Code (IaC) & Configuration Management

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| Terraform | X PER IL MIO HOMELAB|
| OpenTofu | |
| Ansible | |
| Azure Bicep / ARM Templates |X |
| Packer | |

---

## 3. Ecosistema Kubernetes & Cloud Native

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| Ingress Controller (NGINX Ingress / Traefik / Envoy) | X|
| Kubernetes Gateway API | |
| Service Mesh (Istio / Linkerd) | X|
| cert-manager | |
| External Secrets Operator (ESO) | X|
| Policy-as-Code (Kyverno / OPA Gatekeeper) | |
| Velero (backup/restore Kubernetes) | |
| Argo Rollouts (canary / blue-green K8s) | |
| Prometheus (metriche / Alertmanager) | X|
| Loki / ELK / OpenSearch (log aggregation) | X|
| OpenTelemetry (tracing distribuito) | |
| Network Policies / Cilium / Calico | |

---

## 4. DevSecOps, Supply Chain & Compliance

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| Cosign / Sigstore (firma immagini container) | X|
| SBOM (Syft / Grype / CycloneDX / SPDX) | X|
| Checkov / tfsec / Kubescape | |
| Gitleaks / TruffleHog (secret scanning) | X|
| OWASP ZAP / DAST | |
| Hadolint / Dockle (linting Dockerfile) | |
| SLSA provenance / artifact attestation | |

---

## 5. Cloud — Microsoft Azure & Oracle Cloud (OCI)

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| Azure Key Vault |X |
| Azure Container Registry (ACR) | X|
| Azure Application Insights / Azure Monitor | X|
| Azure Front Door / Application Gateway | |
| Azure Entra ID (ex Azure AD / RBAC / Managed Identities) | X|
| Azure Durable Functions / Logic Apps |X |
| Azure Storage Accounts / Blob Storage | X|
| OCI IAM / Dynamic Groups / VCN / Load Balancer | |
| OCI Container Registry (OCIR) |X |

---

## 6. Backend, Database, Messaging & Testing

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| RabbitMQ *(già nei vecchi .md)* |X |
| Microsoft SQL Server *(già nei vecchi .md)* | X|
| PostgreSQL | X|
| Apache Kafka | |
| gRPC / Protobuf |X |
| OpenAPI / Swagger / AsyncAPI |X |
| Entity Framework Core (EF Core) |X |
| Hibernate / Spring Data JPA | X|
| Resilience4j / Polly (circuit breaker, retry, bulkhead) | |
| JUnit / Mockito / xUnit / NUnit / Testcontainers | X|
| Flyway / Liquibase / EF Migrations | |
| Node.js / TypeScript (tooling o microservizi) |X |
| Maven / Gradle / NuGet / Poetry / uv | X|

---

## 7. Architettura, Metodologie & Governance

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| CQRS / Event Sourcing | X|
| Outbox Pattern / Saga Pattern | X|
| C4 Model / Architecture Decision Records (ADR) | |
| DORA Metrics | |
| Chaos Engineering / Load Testing (k6 / JMeter / Locust) |X JMETER |
| ISO 27001 / GDPR / SOC 2 | |
| Post-mortem Blameless / SLO-SLI-Error Budget | |

---

## 8. Sistemi, Networking, Homelab & Embedded

| Skill / Tecnologia (Contesto) | Conferma (x) |
| --- | :---: |
| ZFS (pool, dataset, snapshot, replication) | |
| VLAN / Firewall (nftables / iptables / OPNsense / pfSense) | |
| Reverse Proxy (Caddy / Nginx Proxy Manager / HAProxy / Traefik) | X|
| MQTT / Zigbee / Z-Wave / Matter (Home Assistant) | X|
| C / C++ Embedded (ESP-IDF / PlatformIO) | |
| Docker Compose (orchestrazione homelab) |X |
| Systemd / Troubleshooting kernel (`strace`, `perf`, `tcpdump`, `ss`) | X|
