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

Operating systems, Linux cgroups, backend runtimes, low-level networking, and embedded firmware performance.

### Key Metrics
- -30% compute cost via .NET 8 Isolated refactoring
- SPI DMA at 80 MHz driving LVGL 8 at 30 FPS
- -20 mA idle draw via hardware audio power gating (GPIO46)

### Technologies

| Technology | Scope | Context | Technical Impact |
| --- | --- | --- | --- |
| **Linux Kernel & OS** | Resource quotas, cgroups v1/v2, thread pools, and I/O debugging | AKS / OKE clusters, Linux VMs, CI runner nodes | Resolved container quota vs. JVM misalignment to eliminate OOM crashes under ~3,000 TPS load |
| **Java (8 → 11 → 17) & Spring Boot** | Enterprise microservices, shared libraries, and reactive streams | Walgreens Boots Alliance (WBA) | Standardized CloudMessage library and executed zero-downtime runtime upgrades |
| **C# / .NET 8 (Isolated Worker Model)** | High-throughput serverless microservices and order processing | Walgreens Boots Alliance (WBA) | -30% compute cost by replacing 23–25 Spring Boot replicas with 19 serverless instances |
| **Python** | Time-series forecasting, CNN deep learning, and platform automation | ACT Operations Research (Cod19), University of Salerno, Sisal | Hospital bed saturation models and automated telemetry/KPI extraction utilities |
| **Go & Bash** | Platform CLIs, helper utilities, and CI/CD automation scripts | Sisal (Flutter SEA), Platform Engineering | Lightweight, low-overhead code metrics aggregation and build automation |
| **ESPHome (ESP32-S3 Edge Firmware)** | Custom bare-metal firmware for microcontroller edge displays | SmartDisplay (Open Source) | 30 FPS LVGL 8 UI via 80 MHz SPI DMA, circular LIFO alarm buffer, Passive BLE Proxy |
| **Tailscale (WireGuard)** | Zero-trust encrypted point-to-point mesh networking | Homelab & Remote Ops | Secure remote administration with zero exposed WAN ports |
| **NFS** | Shared network storage for virtualized workloads | Homelab Proxmox & Dedicated NAS | Persistent volumes for immutable snapshots and container data |

---

## L1 · Platform — Containers, CI/CD, AppSec & Quality

Software delivery automation, container engineering, ephemeral runner fleets, quality gates, and shift-left security.

### Key Metrics
- 4,500+ repositories governed by reusable pipelines
- -27% CI cycle time through step parallelization
- -60% SonarQube LoC & +70% metrics extraction speed

### Technologies

| Technology | Scope | Context | Technical Impact |
| --- | --- | --- | --- |
| **Docker** | Multi-stage builds, layer caching, and container hardening | Sisal, WBA, Homelab | Minimal OCI-compliant images with reduced footprint and attack surface |
| **Proxmox VE (Hypervisor, VM & LXC)** | Type-1 bare-metal virtualization and LXC orchestration | Homelab Infrastructure | Isolated workloads backed by automated ZFS snapshots |
| **Actions Runner Controller (ARC)** | Autoscaling ephemeral GitHub Actions runners on Kubernetes | Sisal (Flutter SEA) | Multi-stack isolation (Java, .NET, Python, Node.js, Go) and elastic build capacity |
| **Orka (macOS Bare-Metal Mobile CI)** | Apple bare-metal virtualization for mobile build runners | Sisal (Flutter SEA) | Dedicated CI pipelines for iOS, Android, and Unity assets |
| **GitHub Actions (Reusable & Composite)** | Modular CI framework across 4,500+ enterprise repositories | Sisal (Flutter SEA) | -27% CI cycle time via parallelized tests, security scans, and image builds |
| **SonarQube (Quality Gates)** | Three-tier blocking gates (Bronze/Silver/Gold) on New Code | Sisal (Flutter SEA) | -60% licensed LoC and +70% speed by moving metrics extraction to scheduled InfluxDB workflows |
| **Veracode (SAST & SCA)** | Static code analysis and third-party dependency scanning | Sisal (Flutter SEA) | Shift-left CVE detection blocking vulnerable merges on protected branches |
| **Veracode Firewall & Nexus Pro** | Supply-chain proxy inspecting Maven, npm, NuGet, PyPI, and Docker | Sisal (Flutter SEA) | Preventive blocking of malicious or critically vulnerable upstream packages |
| **SBAI Regulatory Compliance (ADM)** | Supervised Build and Install provenance automation | Sisal (Flutter SEA) | Immutable build logs and cryptographic checksums for regulatory audits |
| **InfluxDB & Grafana** | Time-series build telemetry and code quality KPI dashboards | Sisal (Flutter SEA) | Real-time visibility into pipeline performance and tech debt across 4,500+ repos |
| **Backstage (IDP)** | Internal Developer Portal, service catalog, and documentation | Sisal (Flutter SEA) | Faster service discovery and standardized pipeline templates |

---

## L2 · Cloud — Cloud, Orchestration & Distributed Data

Multi-cloud Kubernetes clusters, declarative GitOps, event-driven streaming, serverless scale, and zero-trust ingress.

### Key Metrics
- ~3,000 peak TPS routed through Azure Service Bus
- 3 core decoupling and protocol-conversion middlewares
- -10% cluster cost via KEDA & -15% non-prod via Spot Instances

### Technologies

| Technology | Scope | Context | Technical Impact |
| --- | --- | --- | --- |
| **Kubernetes (AKS & OKE, 20–30 nodes)** | Production container orchestration across Azure and OCI | Sisal (Flutter SEA), Walgreens Boots Alliance (WBA) | High-availability clusters with zero-downtime rolling updates |
| **GitOps (ArgoCD, Helm, Kustomize)** | Declarative continuous delivery reconciled from Git | Sisal (Flutter SEA) | CI-driven manifest patching and continuous cluster state reconciliation |
| **KEDA (Event-Driven Autoscaling)** | Horizontal pod scaling driven by Service Bus queue depth | Walgreens Boots Alliance (WBA) | -10% cluster compute cost through demand-driven scaling |
| **Microsoft Azure** | Functions, APIM, AKS, and Spot Instances for serverless platforms | Walgreens Boots Alliance (WBA) | -15% non-prod environment cost via Spot Instances and centralized API governance |
| **Oracle Cloud Infrastructure (OCI, OKE)** | Enterprise cloud hosting Kubernetes build clusters and runners | Sisal (Flutter SEA) | High-throughput compute supporting thousands of concurrent daily pipelines |
| **Cosmos DB & Change Feed** | Distributed NoSQL storage with reactive mutation streaming | Walgreens Boots Alliance (WBA) | Change Feed ⇄ Service Bus pattern decoupling persistence from event propagation |
| **Azure Service Bus (~3,000 TPS)** | Enterprise broker with FIFO sessions and transactional queues | Walgreens Boots Alliance (WBA) | Core routing backbone serving 9,000+ retail pharmacies at peak throughput |
| **Azure EventHub** | High-volume event streaming for logs and analytics ingestion | Walgreens Boots Alliance (WBA) | Service Bus ⇄ EventHub bridge separating transactional and analytical traffic |
| **Redis** | In-memory caching and distributed state store | Sisal, WBA | Sub-millisecond read latency and backend database offloading |
| **Sealed Secrets & OCI Vault** | Encrypted secret lifecycle integrated into GitOps repositories | Sisal (Flutter SEA) | Safe version-controlled secrets decrypted strictly inside target clusters |
| **Cloudflare Tunnels (Zero-Trust)** | Authenticated outbound TLS tunnels without inbound port forwarding | Homelab Infrastructure | End-to-end TLS exposure with automated edge protection |

---

## Troubleshooting & STAR Cases

### Case A: AKS & Legacy JVM Cgroup Quota Breaking Change
*Deep Troubleshooting · Kubernetes / JVM Cgroups*

- **Situation:** After a Kubernetes/containerd node upgrade on AKS, legacy Java microservices experienced recurring Out-Of-Memory (OOM) crashes and steep throughput degradation.
- **Task:** Isolate the root cause on production order-routing workloads (~3,000 TPS) and restore full availability without regressions.
- **Action:** Profiled JVM memory behavior inside containers and isolated a runtime failure to recognize container cgroup quotas (binding incorrectly to host node capacity and exhausting thread pools). Escalated to Microsoft Engineering (L3), identified the backported runtime fix, and standardized container images with explicit cgroup isolation flags.
- **Result:** Eliminated OOM crashes immediately, restored predictable memory limits, and safeguarded operations across 9,000+ pharmacies.

### Case B: Azure Service Bus SDK Metadata Persistence Bug
*Deep Troubleshooting · Cloud SDK Escalation*

- **Situation:** Under peak message volume on Azure Service Bus, a metadata manipulation routine intermittently dropped custom attributes during apply.
- **Task:** Determine whether the defect originated in internal middleware code or inside the cloud provider's managed SDK.
- **Action:** Built a minimal, reproducible PoC in isolation, captured binary network traces, and led formal escalation with Microsoft Engineering proving a client SDK defect.
- **Result:** Shipped an immediate application-level workaround guaranteeing zero data loss, then aligned cleanly to the vendor patch upon release.
