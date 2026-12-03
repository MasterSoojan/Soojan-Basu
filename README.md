# Soojan Basu — Developer Portfolio (`Precision Engineering Lab`)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-soojan--basu.netlify.app-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://soojan-basu.netlify.app/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Accessibility](https://img.shields.io/badge/WCAG%202.1-AA-green?style=for-the-badge&logo=w3c&logoColor=white)](https://www.w3.org/WAI/standards-guidelines/wcag/)

An interactive, accessibility-first developer portfolio designed around a **Precision Engineering Lab & Kinetic Bento** aesthetic, with dual **Obsidian Lab** (dark) and **Draftsman Paper** (light) themes, self-hosted variable typography, and zero runtime third-party requests.

🌐 **Production Deployment**: **[https://soojan-basu.netlify.app/](https://soojan-basu.netlify.app/)**

---

## ✨ Highlights & Interactive Features

* **Switchable `2D Mesh` / `3D Core` Hero Topology**: Toggle the hero backdrop live between a cursor-reactive 2D PCB/neural node field and a 3D perspective neural + hardware orbital lattice, paired with a domain focus switcher (`All Systems`, `AI Pipelines`, `Full-Stack Web`, `Embedded & BLE`).
* **6 Interactive Engineering Architecture Labs**: Click any project or internship system to inspect layer nodes and run live interactive simulations:
  * *Humanize AI Pipeline*: Concurrent `asyncio` evaluation with timeout fault injection, secondary LLM fallback, and deterministic scoring.
  * *VRCookiez*: Supabase Auth & Postgres Row-Level Security (`RLS`) role simulator.
  * *Smart Safety Beacon*: Live `MAX30102` PPG waveform, `BME680` AQI sliders, `SSD1306` OLED preview, and physical SOS alert.
  * *PID Line-Follower*: Real-time `Kp` / `Ki` / `Kd` closed-loop steering step-response curve.
  * *DisasterReady* & *Credify*: Interactive preparedness drill and MySQL 3NF verification/fraud audit simulator.
* **Global `⌘K` / `Ctrl+K` Command Palette**: Jump to any section, open any interactive lab, copy email, print a 1-page resume (`@media print`), toggle themes, or launch the **Droste Call-Stack Visualizer** (`Portfolio ↗` recursion Easter egg with nested frames and depth-8 stack overflow unwind).
* **Zero Runtime External Requests**: Self-hosted `Space Grotesk`, `Inter`, and `JetBrains Mono` variable `.woff2` fonts via `@fontsource-variable/*`, bundled alongside local SVGs and `public/Soojan_Basu_Resume.pdf`.
* **Verified Accessibility & Quality**: **23 Playwright E2E tests** including `@axe-core/playwright` WCAG 2.1 AA audits across `375px` and `1440px` viewports, reduced-motion support, and no-JS resume fallback.

---

## 📚 Documentation

* **[System Architecture](docs/architecture.md)** — Component tree, zero-flash theme engine, design tokens, and accessibility contracts.
* **[Technology Stack](docs/tech_stack.md)** — Dependencies, production bundle budgets (`<= 320 KiB` JS, `<= 65 KiB` CSS), and file layout.
* **[Mastering GitHub Actions](docs/github_actions.md)** — Reference CI/CD triggers, caching, and bundle budget pipelines.
* **[Developer Workflow](docs/workflow.md)** — Branch strategy, resume synchronization, and Netlify deployment.
* **[Future Plans & Roadmap](docs/future_plans.md)** — Completed milestones, DevOps backlog, and technical goals.

---

## 🚀 Quick Start & Verification

```bash
npm ci
npm run dev

# Verification suite
npm run lint
npm run typecheck
npm run build
PLAYWRIGHT_USE_PRODUCTION=true npm test
```
