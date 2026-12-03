# Technology Stack & Tooling

A breakdown of runtime dependencies, self-hosted fonts, build pipeline, testing setup, and production performance budgets for the **Precision Engineering Lab** portfolio (`redesign/engineering-lab`).

---

## 1. Core Stack

| Layer | Technology | Version | Rationale |
| :--- | :--- | :--- | :--- |
| **Framework** | [React](https://react.dev/) | `^19.2.7` | Functional components, strict TypeScript ergonomics, zero global store bloat. |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | `~6.0.2` | Strict compile-time checking (`erasableSyntaxOnly`, `verbatimModuleSyntax`, `noUnusedLocals`). |
| **Bundler & Dev Server** | [Vite](https://vite.dev/) | `^8.1.1` | Fast HMR and tree-shaken production builds. |
| **Styling & Design System** | Vanilla CSS + [Tailwind CSS](https://tailwindcss.com/) | `^4.3.3` | Custom Obsidian Lab / Draftsman Light tokens, pointer spotlights, and `@media print` resume sheet. |
| **Self-Hosted Variable Fonts** | `@fontsource-variable/*` (`space-grotesk`, `inter`, `jetbrains-mono`) | `^5.3.0` | Bundled locally as `.woff2` files so zero external font requests occur at runtime. |
| **Icons** | [Lucide React](https://lucide.dev/) | `^1.84.0` | Tree-shaken uniform stroke vector icons. |
| **Linter** | [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) | `^1.71.0` | Sub-50ms Rust static analysis across React, TypeScript, and Oxc rules. |
| **End-to-End & A11y** | [Playwright](https://playwright.dev/) + `@axe-core/playwright` | `^1.63.0` / `^4.13.0` | Headless Chromium layout, simulator, and WCAG 2.1 AA audits across `375px` and `1440px`. |
| **Hosting & CDN** | [Netlify](https://www.netlify.com/) | Live | Global Edge CDN deployments triggered from `main`. |

---

## 2. Production Performance Budgets

Enforced in [`tests/portfolio.spec.ts`](../tests/portfolio.spec.ts) against `vite preview` (`PLAYWRIGHT_USE_PRODUCTION=true`):

```typescript
expect(scriptBytes).toBeLessThanOrEqual(320 * 1024); // <= 320 KiB
expect(styleBytes).toBeLessThanOrEqual(65 * 1024);   // <= 65 KiB
expect(external).toEqual([]);                        // 0 third-party requests
```

### Measured Production Asset Sizes

| Asset | Uncompressed Size | Gzip Compressed | Budget Limit | Status |
| :--- | :--- | :--- | :--- | :--- |
| **JavaScript (`dist/assets/*.js`)** | `280.52 kB` | `88.01 kB` | `320 KiB` | **PASSED** |
| **CSS (`dist/assets/*.css`)** | `50.63 kB` | `11.93 kB` | `65 KiB` | **PASSED** |
| **HTML (`dist/index.html`)** | `1.75 kB` | `0.81 kB` | — | Lightweight entry point |

---

## 3. Directory Layout

```text
RESUME2/
├── docs/
│   ├── architecture.md
│   ├── future_plans.md
│   ├── github_actions.md
│   ├── tech_stack.md
│   └── workflow.md
├── public/
│   ├── Soojan_Basu.jpg               # Web-optimized portrait (315 KB)
│   ├── Soojan_Basu_Resume.pdf        # Downloadable PDF resume
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── labs/
│   │   │   ├── AiPipelineSim.tsx     # Concurrent asyncio + fallback simulator
│   │   │   ├── BleBeaconSim.tsx      # PPG waveform + SSD1306 OLED + SOS lab
│   │   │   ├── CredifyVerifySim.tsx  # MySQL 3NF verification & fraud audit lab
│   │   │   ├── DisasterDrillSim.tsx  # Preparedness emergency drill lab
│   │   │   ├── PidSteeringSim.tsx    # Closed-loop PID tuning response curve
│   │   │   └── VrcookiezFlowSim.tsx  # Supabase Auth & Postgres RLS simulator
│   │   ├── ArchitectureLabModal.tsx  # Accessible interactive workbench dialog
│   │   ├── BentoPanel.tsx            # Spotlight-tracked bento container
│   │   ├── CommandPalette.tsx        # Global Cmd/Ctrl+K quick launcher
│   │   ├── Contact.tsx               # CTA, clipboard copy pill & SiteFooter
│   │   ├── CyberCore3DCanvas.tsx     # 3D perspective neural + PCB canvas
│   │   ├── Education.tsx             # CGPA meter, coursework & hackathons
│   │   ├── Experience.tsx            # Deliverable cards & AI Lab trigger
│   │   ├── ExternalProfiles.tsx      # Shared GitHub, Portfolio & LinkedIn links
│   │   ├── Hero.tsx                  # 2D/3D Hero, focus switcher & portrait
│   │   ├── Personal.tsx              # Cricket, chess background & languages
│   │   ├── ProjectSchematic.tsx      # Custom SVG schematics per project
│   │   ├── Projects.tsx              # Asymmetric bento grid & lab triggers
│   │   ├── ReactiveTopologyCanvas.tsx# 2D cursor-reactive PCB/neural mesh
│   │   ├── RecursionToast.tsx        # Droste Call-Stack Visualizer (?recursion=)
│   │   ├── SectionHeading.tsx        # Shared accessible section headers
│   │   └── SiteHeader.tsx            # Floating dock, ⌘K trigger & mobile drawer
│   ├── content/
│   │   ├── labs.ts                   # Domain focus mappings & lab architecture data
│   │   └── portfolio.ts              # Typed SSOT resume data module
│   ├── hooks/
│   │   ├── useRecursionHref.ts       # pushState-backed recursion depth state
│   │   ├── useSpotlight.ts           # Pointer-follow CSS custom property updater
│   │   └── useTheme.ts               # Cross-tab, storage-resilient theme hook
│   ├── utils/
│   │   └── clipboard.ts              # Shared clipboard copy with fallback
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── tests/
    └── portfolio.spec.ts             # 23 Playwright + Axe WCAG 2.1 AA specs
```

---

## 4. Key Scripts

* `npm run dev` — Start Vite dev server on port `5173`.
* `npm run lint` — Run Oxlint across `src/`.
* `npm run typecheck` — Run `tsc -b`.
* `npm run build` — Typecheck and bundle into `dist/`.
* `npm run test` — Run 23 Playwright & Axe checks against Vite dev server.
* `PLAYWRIGHT_USE_PRODUCTION=true npm test` — Run all 23 checks plus bundle size assertions against `vite preview`.
* `npm run check` — Run `lint && build && test`.
