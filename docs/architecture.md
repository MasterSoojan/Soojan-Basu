# System Architecture & Design Philosophy

This document outlines the architecture, component hierarchy, design token system, and accessibility contracts governing the **Soojan Basu Developer Portfolio** (`RESUME2` — Precision Engineering Lab & Kinetic Bento).

---

## 1. Architectural Principles

* **Zero Runtime Third-Party Requests**: All variable fonts (`Space Grotesk`, `Inter`, `JetBrains Mono` via `@fontsource-variable/*`), icons (`lucide-react`), SVG schematics, portrait assets, and the PDF resume are bundled or hosted locally. Zero external CDNs or tracker scripts.
* **Strict Performance Budgets**:
  * Decoded JavaScript bundle: **$\le$ 320 KiB**
  * Decoded CSS stylesheet: **$\le$ 65 KiB**
  * Page load third-party requests: **0**
* **KISS & DRY Component Boundaries**: Shared utilities ([clipboard.ts](../src/utils/clipboard.ts), [ExternalProfiles.tsx](../src/components/ExternalProfiles.tsx), [BentoPanel.tsx](../src/components/BentoPanel.tsx), [useSpotlight.ts](../src/hooks/useSpotlight.ts)) eliminate repeated UI and browser-API logic without heavyweight state containers.
* **Single Source of Truth (SSOT)**: All resume facts, experience deliverables, projects, skills, education, and personal data reside in [`src/content/portfolio.ts`](../src/content/portfolio.ts), while interactive lab definitions and domain mappings live in [`src/content/labs.ts`](../src/content/labs.ts).

---

## 2. Component Hierarchy & Data Flow

```mermaid
graph TD
    App["App.tsx (Theme, Domain Filter, Modal & Palette State)"]
    App --> Header["SiteHeader.tsx (Floating Command Dock + ⌘K Trigger)"]
    App --> Main["main#main (Semantic Container)"]
    App --> Footer["SiteFooter (in Contact.tsx)"]
    App --> LabModal["ArchitectureLabModal.tsx (6 Interactive Simulators)"]
    App --> Palette["CommandPalette.tsx (Global ⌘K / Ctrl+K Search)"]
    App --> Recursion["RecursionToast.tsx (Droste Call-Stack Visualizer)"]

    Main --> Hero["Hero.tsx (2D Mesh / 3D Core Canvas, Focus Switcher, Portrait)"]
    Main --> Experience["Experience.tsx (Deliverables & AI Lab Launcher)"]
    Main --> Projects["Projects.tsx (Bento Cards + ProjectSchematic.tsx)"]
    Main --> Skills["Skills.tsx (Searchable Capability Matrix)"]
    Main --> Education["Education.tsx (CGPA Gauge, Schooling, Hackathons)"]
    Main --> Personal["Personal.tsx (Cricket, Chess Background, Languages)"]
    Main --> Contact["Contact.tsx (CTA, Clipboard Pill, Print Trigger)"]

    Portfolio[("portfolio.ts (SSOT Resume Data)")] -.-> Hero & Experience & Projects & Skills & Education & Personal & Contact
    Labs[("labs.ts (Domain Maps & Lab Specs)")] -.-> Hero & Experience & Projects & Skills & LabModal & Palette
```

---

## 3. Theme Engine & Zero-Flash Hydration

Theme selection supports automatic OS detection (`prefers-color-scheme`) and explicit user override with cross-tab synchronization via `localStorage`:

1. An inline pre-render script in [`index.html`](../index.html) reads `localStorage.getItem("portfolio-theme")` (falling back to `matchMedia("(prefers-color-scheme: dark)")`) and sets `document.documentElement.dataset.theme` before CSS paints.
2. [`useTheme.ts`](../src/hooks/useTheme.ts) is mounted once in [`App.tsx`](../src/App.tsx) and passed to `SiteHeader` and `CommandPalette`, preventing duplicate media/storage listeners and gracefully falling back to in-memory state if storage writes throw.
3. [`ReactiveTopologyCanvas.tsx`](../src/components/ReactiveTopologyCanvas.tsx) and [`CyberCore3DCanvas.tsx`](../src/components/CyberCore3DCanvas.tsx) observe `data-theme` attribute changes via `MutationObserver` so static reduced-motion frames repaint cleanly on theme switch.

---

## 4. Design Token System (`src/index.css`)

| Token | Obsidian Lab (`dark`, default) | Draftsman Paper (`light`) | Purpose |
| :--- | :--- | :--- | :--- |
| `--bg` | `#07090d` | `#f3f6fa` | Grid-lined canvas backdrop |
| `--surface` | `#0d1117` | `#ffffff` | Primary bento surfaces |
| `--surface-soft` | `#17202e` | `#e6edf7` | Chips, pills, and secondary buttons |
| `--text` | `#f1f5f9` | `#0b1322` | High-contrast primary copy |
| `--muted` | `#94a3b8` | `#475569` | Secondary descriptions & labels |
| `--accent-text` | `#22d3ee` | `#0c627a` | Telemetry cyan / architectural teal accents |
| `--signal` | `#fb923c` | `#b43b09` | Hardware triggers & focus indicators |

---

## 5. Accessibility, Print & Motion Contracts

1. **Skip Navigation & Landmarks**: Accessible `.skip-link` jumps straight to `#main`; sections use `tabIndex={-1}` for programmatic focus restoration.
2. **Dialog & Drawer Focus Handling**: Mobile menu, `ArchitectureLabModal`, and `CommandPalette` close on `Escape` and restore focus to the triggering element.
3. **WCAG 2.1 AA Compliance**: Verified via `@axe-core/playwright` across `375px` mobile and `1440px` desktop viewports in both themes as well as inside open interactive lab dialogs.
4. **Reduced Motion & Print**: `@media (prefers-reduced-motion: reduce)` halts canvas animation loops and transitions; `@media print` formats the portfolio into a clean black-on-white resume page.
