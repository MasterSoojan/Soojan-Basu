# Future Plans & Engineering Roadmap

This document outlines completed milestones, backlog enhancements, DevOps automation, and technical learning goals for **Soojan Basu** (`RESUME2`).

---

## 1. Portfolio Roadmap & UI Enhancements

### Phase 1: Completed Core Upgrades
* [x] **Personal Headshot Integration**: Added web-optimized portrait in [`public/Soojan_Basu.jpg`](../public/Soojan_Basu.jpg) (`315 KB`, `960×1280`) with `avatarUrl: "/Soojan_Basu.jpg"` in [`src/content/portfolio.ts`](../src/content/portfolio.ts) and viewfinder framing in [`Hero.tsx`](../src/components/Hero.tsx).
* [x] **Project Repositories & Live Demos**: Added verified repository and deployment links in [`portfolio.ts`](../src/content/portfolio.ts) (VRCookiez, DisasterReady, Credify).
* [x] **One-Click Email Copy Interaction**: Unified email copy pill with shared [`copyTextToClipboard`](../src/utils/clipboard.ts) helper and `aria-live` announcement.
* [x] **Print Stylesheet (`@media print`)**: Added executive print layout in [`src/index.css`](../src/index.css) and footer/palette print triggers (`Ctrl + P`).
* [x] **Interactive System Architecture Walkthroughs**: Built [`ArchitectureLabModal.tsx`](../src/components/ArchitectureLabModal.tsx) with live simulators across all 6 labs (Humanize `asyncio`/LLM fallback, VRCookiez RLS, Smart Safety Beacon BLE/OLED/SOS, PID steering curve, DisasterReady drill, and Credify 3NF audit).
* [x] **Command Palette (`⌘K`) & Droste Recursion Debugger**: Added global keyboard palette ([`CommandPalette.tsx`](../src/components/CommandPalette.tsx)) and live nested call-stack visualizer ([`RecursionToast.tsx`](../src/components/RecursionToast.tsx)).

### Phase 2: Future Polish
* [ ] **Full Project Catalog on Website**: Expand the website's Projects showcase to feature **every** built project with category filtering, while keeping the downloadable PDF resume ([`Soojan_Basu_Resume.pdf`](../public/Soojan_Basu_Resume.pdf)) curated to top selected highlights.
* [ ] **Technical Writing / Case Studies Section**: A lightweight markdown-powered articles section documenting practical learnings in LLM orchestration, async Python, and embedded BLE communications.
* [ ] **Cleanup of Legacy Starter Assets**: Decide whether to remove unused template starter files (`public/icons.svg`, `src/assets/hero.png`).

---

## 2. CI/CD & DevOps Automation

* [ ] **Activate GitHub Actions CI Quality Gate**:
  * Add `.github/workflows/ci.yml` following [`docs/github_actions.md`](github_actions.md).
  * Enforce automated linting (`oxlint`), typechecking (`tsc -b`), production build, and Playwright verification on pull requests.
* [ ] **Automated Netlify Deploy Previews**:
  * Enable Netlify GitHub App PR previews targeting `main`.
* [ ] **Automated Lighthouse Auditing**:
  * Integrate `@lhci/cli` (Lighthouse CI) to track Performance, Accessibility, Best Practices, and SEO scores.

---

## 3. Technical Skillset & Engineering Goals (2026 – 2027)

### AI Engineering & Agentic Workflows
* **Multi-Agent Orchestration**: Deeper exploration of LangGraph, CrewAI, and AutoGen for deterministic tool-calling and multi-agent collaboration.
* **Local Inference & Quantization**: Running quantized open-weight models locally with Ollama and vLLM using strict structured outputs.
* **Advanced RAG Architectures**: Hybrid search (dense + BM25 sparse), re-ranking models, and contextual compression pipelines.

### Backend & Distributed Systems
* **High-Throughput Services**: Expanding from Python/`asyncio` and Node.js into **Go** and **Rust** for latency-sensitive backend services and CLI tooling.
* **Event-Driven Architectures**: Message brokers (RabbitMQ, Kafka, Redis Streams) for decoupled background processing.
* **Database Optimization**: Query profiling, indexing strategies, and read-replica patterns in PostgreSQL and MongoDB Atlas.

### Embedded Systems & Connected Hardware
* **Real-Time Operating Systems (RTOS)**: FreeRTOS multitasking, queues, and semaphores on ESP32-S3 / ESP32-C3.
* **Edge AI & TinyML**: Quantized inference on microcontrollers via TensorFlow Lite Micro.
* **Wireless Mesh Networks**: ESP-NOW and BLE Mesh for multi-node sensor telemetry.

---

## 4. Academic & Career Milestones

* [ ] **Smart India Hackathon**: Build and pitch AI-assisted hardware or public-infrastructure software.
* [ ] **Open-Source Contributions**: Contribute fixes and tooling improvements to developer CLI and AI orchestration libraries.
* [ ] **BCA Graduation (Class of 2027)**: Complete final-year capstone project at RCC Institute of Information Technology.
* [ ] **Career Transition**: Step into a full-time Software Engineer or AI Product Engineer role building reliable distributed systems.
