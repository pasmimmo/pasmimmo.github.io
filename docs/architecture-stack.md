<!-- Generated from src/data/cv.json by scripts/generate-docs.mjs. Do not edit manually. -->

# 3-Layer Architecture Stack Specification

Technical breakdown of **Domenico Pascucci** (`@pasmimmo`) across three abstraction layers.

See also: [Repository README](../README.md) · [English ATS CV](cv-en.md) · [Italian ATS CV](cv-it.md)

---

## Overview

```text
  +-------------------------------------------------------------------+
  | L2 · Cloud    | Cloud, Orchestration & Distributed Data           |
  |               | AKS, OKE, ArgoCD, KEDA, Cosmos DB, Service Bus    |
  +-------------------------------------------------------------------+
  | L1 · Platform | Containers, CI/CD, AppSec & Quality               |
  |               | Docker, Proxmox VE, ARC, SonarQube, Veracode      |
  +-------------------------------------------------------------------+
  | L0 · Core     | Bare-Metal, OS & Core Runtimes                    |
  |               | Linux Kernel, Java/Spring, .NET 8, ESPHome, NFS   |
  +-------------------------------------------------------------------+
```

---

## L0 · Core — Bare-Metal, OS & Core Runtimes

Operating systems, Linux/systemd diagnostics, backend runtimes, API contracts, low-level networking, and embedded edge firmware.

### Key Metrics
- 3,000+ TPS & -30% compute cost via Java → Azure Functions (.NET 8 Isolated)
- SPI DMA at 80 MHz driving LVGL 9 at 30 FPS (ESP32-S3)
- -20 mA idle draw via hardware audio power gating (GPIO46)

### Technologies

| Technology | Scope | Context | Technical Impact |
| --- | --- | --- | --- |
| **Linux Kernel, Systemd & OS Diagnostics** | Resource quotas, cgroups v1/v2, systemd services, strace, perf, tcpdump, ss | AKS / OKE clusters, Linux VMs, CI runner nodes | Resolved container cgroup quota vs. JVM misalignment, eliminating recurring OOM crashes on AKS Java workloads |
| **Java (8 → 11 → 17) & Spring Boot** | Microservices, Spring Data JPA/Hibernate, Maven/Gradle, JUnit/Mockito/Testcontainers | Walgreens Boots Alliance (WBA) | Standardized CloudMessage library and executed zero-downtime runtime upgrades |
| **C# / .NET 8 (Isolated Worker Model)** | Serverless microservices, Entity Framework Core, NuGet, xUnit/NUnit | Walgreens Boots Alliance (WBA) | 3,000+ TPS sustained and -30% compute cost by refactoring 23–25 Java/Spring Boot replicas into 19 serverless C#/.NET 8 Isolated Azure Functions |
| **Python (Poetry & uv)** | Time-series forecasting, CNN deep learning, and platform automation | ACT Operations Research (Cod19), University of Salerno, Sisal | Hospital bed saturation models and fast automated telemetry/KPI utilities |
| **Node.js & TypeScript** | Platform automation tooling, CI helpers, and supporting microservices | Sisal (Flutter SEA), Platform Engineering | Cross-team scripting and web/API tooling alongside multi-stack runner pipelines |
| **Go & Bash** | Platform CLIs, helper utilities, and CI/CD automation scripts | Sisal (Flutter SEA), Platform Engineering | Lightweight, low-overhead code metrics aggregation and build automation |
| **gRPC / Protobuf & API Contracts** | High-efficiency RPC plus OpenAPI, Swagger, and AsyncAPI specifications | Walgreens Boots Alliance (WBA), Sisal | Strict contract-first integration across synchronous and event-driven services |
| **ESPHome & Home Assistant Protocols** | ESP32-S3 bare-metal firmware, MQTT, Zigbee, Z-Wave, Matter | esphome-devices, ha-smart-zone-heating, Homelab IoT | LVGL 9 circular UI at 30 FPS via 80 MHz SPI DMA, LIFO carousel, assist voice/TTS, VL53L0X ToF filtering, and local smart home integration |
| **Tailscale (WireGuard)** | Zero-trust encrypted point-to-point mesh networking | Homelab & Remote Ops | Secure remote administration with zero exposed WAN ports |
| **NFS** | Shared network storage for virtualized workloads | Homelab Proxmox & Dedicated NAS | Persistent volumes for backups and container data |

---

## L1 · Platform — Containers, CI/CD, AppSec & Quality

Delivery automation, container orchestration, supply-chain security, secret scanning, observability, and load testing.

### Key Metrics
- 4,500+ repositories governed by reusable pipelines
- -27% CI cycle time through step parallelization
- -60% SonarQube LoC & +70% metrics extraction speed

### Technologies

| Technology | Scope | Context | Technical Impact |
| --- | --- | --- | --- |
| **Docker & Docker Compose** | Multi-stage builds, layer caching, hardening, and multi-container orchestration | Sisal, WBA, Homelab | Minimal OCI-compliant images and reproducible self-hosted service stacks |
| **Proxmox VE (Hypervisor, VM & LXC)** | Type-1 bare-metal virtualization and LXC container isolation | Homelab Infrastructure | Segmented, reliable virtual workloads managed alongside Terraform |
| **Actions Runner Controller (ARC)** | Autoscaling ephemeral GitHub Actions runners on Kubernetes | Sisal (Flutter SEA) | Multi-stack isolation (Java, .NET, Python, Node.js, Go) and elastic build capacity |
| **Orka (macOS Bare-Metal Mobile CI)** | Apple bare-metal virtualization for mobile build runners | Sisal (Flutter SEA) | Dedicated CI pipelines for iOS, Android, and Unity assets |
| **GitHub Actions (Reusable & Composite)** | Modular CI framework across 4,500+ enterprise repositories | Sisal (Flutter SEA) | -27% CI cycle time via parallelized tests, security scans, and image builds |
| **Azure DevOps Pipelines & Drone CI** | Multi-platform CI/CD pipeline authoring, release gates, and automation | Walgreens Boots Alliance (WBA), Prior Delivery | Consistent build, test, and Blue/Green release workflows across cloud platforms |
| **SonarQube (Quality Gates)** | Three-tier blocking gates (Bronze/Silver/Gold) on New Code | Sisal (Flutter SEA) | -60% licensed LoC and +70% speed by moving metrics extraction to scheduled InfluxDB workflows |
| **Veracode (SAST & SCA)** | Static code analysis and third-party dependency scanning | Sisal (Flutter SEA) | Shift-left CVE detection blocking vulnerable merges on protected branches |
| **Veracode Firewall & Nexus Pro** | Supply-chain proxy inspecting Maven, npm, NuGet, PyPI, and Docker | Sisal (Flutter SEA) | Preventive blocking of malicious or critically vulnerable upstream packages |
| **Supply Chain, Secrets & Runtime Security** | Cosign/Sigstore signing, SBOM (Syft/Grype), TruffleHog secret scanning, Trivy, CrowdStrike | Sisal (Flutter SEA) | End-to-end artifact integrity, secret-leak prevention, and container vulnerability defense |
| **SBAI Regulatory Compliance (ADM)** | Supervised Build and Install provenance automation | Sisal (Flutter SEA) | Immutable build logs and cryptographic checksums for regulatory audits |
| **Observability Stack** | Prometheus, Alertmanager, Loki, ELK/OpenSearch, InfluxDB, and Grafana | Sisal (Flutter SEA), Platform Ops | Unified metrics, centralized log aggregation, alerting, and KPI dashboards for 4,500+ repos |
| **Backstage (IDP) & JMeter Testing** | Internal Developer Portal, service catalog, and JMeter load testing | Sisal (Flutter SEA), WBA | Standardized service discovery plus repeatable throughput validation before production releases |

---

## L2 · Cloud — Cloud, Orchestration, IaC & Data

Multi-cloud Kubernetes, service mesh, Infrastructure as Code, GitOps, event streaming, distributed databases, and zero-trust ingress.

### Key Metrics
- 3,000+ peak TPS routed through Azure Service Bus
- 3 core decoupling and protocol-conversion middlewares
- -10% cluster cost via KEDA & -15% non-prod via Spot Instances

### Technologies

| Technology | Scope | Context | Technical Impact |
| --- | --- | --- | --- |
| **Kubernetes (AKS & OKE, 20–30 nodes)** | Production container orchestration across Azure and OCI | Sisal (Flutter SEA), Walgreens Boots Alliance (WBA) | High-availability clusters with zero-downtime rolling updates |
| **Kubernetes Networking & Service Mesh** | NGINX Ingress, Traefik, Envoy, Istio/Linkerd, Caddy, HAProxy | Sisal (Flutter SEA), WBA, Homelab | Resilient traffic routing, mTLS service-to-service communication, and edge reverse proxying |
| **GitOps (ArgoCD, Helm, Kustomize)** | Declarative continuous delivery reconciled from Git | Sisal (Flutter SEA) | CI-driven manifest patching and continuous cluster state reconciliation |
| **Infrastructure as Code** | Terraform (Homelab), Azure Bicep, and ARM Templates | Homelab Infrastructure, Walgreens Boots Alliance (WBA) | Version-controlled, repeatable infrastructure provisioning across cloud and bare-metal |
| **KEDA (Event-Driven Autoscaling)** | Horizontal pod scaling driven by Service Bus queue depth | Walgreens Boots Alliance (WBA) | -10% cluster compute cost through demand-driven scaling |
| **Microsoft Azure Platform** | Functions, Durable Functions, Logic Apps, APIM, AKS, ACR, Monitor/App Insights, Entra ID, Blob Storage, Spot | Walgreens Boots Alliance (WBA) | -15% non-prod cost via Spot Instances, managed identities, and full API/serverless governance |
| **Oracle Cloud Infrastructure (OCI, OKE, OCIR)** | Enterprise cloud hosting Kubernetes build clusters, runners, and container registry | Sisal (Flutter SEA) | High-throughput compute and private OCI image distribution for thousands of daily pipelines |
| **Secret Management** | External Secrets Operator (ESO), Sealed Secrets, Azure Key Vault, OCI Vault | Sisal (Flutter SEA), Walgreens Boots Alliance (WBA) | Encrypted GitOps-safe secret sync decrypted strictly inside authorized runtimes |
| **Cosmos DB & Change Feed** | Distributed NoSQL storage with reactive mutation streaming | Walgreens Boots Alliance (WBA) | Change Feed ⇄ Service Bus pattern decoupling persistence from event propagation |
| **Azure Service Bus (3,000+ TPS)** | Enterprise broker with FIFO sessions and transactional queues | Walgreens Boots Alliance (WBA) | Core transactional routing backbone serving 9,000+ retail pharmacies at 3,000+ TPS peak throughput |
| **Azure EventHub & RabbitMQ** | High-volume event streaming and flexible AMQP message brokering | Walgreens Boots Alliance (WBA) | Service Bus ⇄ EventHub bridge and asynchronous decoupling across enterprise domains |
| **PostgreSQL, Microsoft SQL Server & Redis** | Relational persistence plus in-memory distributed caching | Sisal, WBA | Durable transactional stores protected by sub-millisecond Redis read caching |
| **Cloudflare Tunnels (Zero-Trust)** | Authenticated outbound TLS tunnels without inbound port forwarding | Homelab Infrastructure | End-to-end TLS exposure with automated edge protection |

---

## Troubleshooting & STAR Cases

### Case A: AKS & Legacy JVM Cgroup Quota Breaking Change
*Deep Troubleshooting · Kubernetes / JVM Cgroups*

- **Situation:** After a Kubernetes/containerd node upgrade on AKS, legacy Java microservices experienced recurring Out-Of-Memory (OOM) crashes and steep throughput degradation.
- **Task:** Isolate the root cause on production order-routing AKS workloads serving 9,000+ pharmacies and restore full availability without regressions.
- **Action:** Profiled JVM memory behavior inside containers and isolated a runtime failure to recognize container cgroup quotas (binding incorrectly to host node capacity and exhausting thread pools). Escalated to Microsoft Engineering (L3), identified the backported runtime fix, and standardized container images with explicit cgroup isolation flags.
- **Result:** Eliminated OOM crashes immediately, restored predictable memory limits, and safeguarded operations across 9,000+ pharmacies.

### Case B: Azure Service Bus SDK Metadata Persistence Bug
*Deep Troubleshooting · Cloud SDK Escalation*

- **Situation:** Under peak message volume on Azure Service Bus, a metadata manipulation routine intermittently dropped custom attributes during apply.
- **Task:** Determine whether the defect originated in internal middleware code or inside the cloud provider's managed SDK.
- **Action:** Built a minimal, reproducible PoC in isolation, captured binary network traces, and led formal escalation with Microsoft Engineering proving a client SDK defect.
- **Result:** Shipped an immediate application-level workaround guaranteeing zero data loss, then aligned cleanly to the vendor patch upon release.
