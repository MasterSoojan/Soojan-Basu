# Developer Workflow & Operational Guide

A step-by-step handbook for maintaining, updating, testing, and deploying the portfolio.

---

## 1. Local Development Setup

### Prerequisites
* **Node.js**: `v24+` (see [`.nvmrc`](../.nvmrc)).
* **npm**: `v10+`.
* **Git**: Installed and configured.

### Initial Setup
```bash
# Clone repository
git clone https://github.com/MasterSoojan/Soojan-Basu.git
cd Soojan-Basu

# Clean install dependencies
npm ci

# Start Vite dev server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 2. Branching & Git Strategy

```text
main                      ───●───●───────●─── (Production: triggers Netlify build)
                              \         /
testing                        ●───●───●     (Staging / integration checks)
                                \
redesign/engineering-lab         ●───●       (Current Precision Engineering Lab)
```

* **`main`**: Production branch. Pushing to `main` triggers Netlify's build and deploys to [soojan-basu.netlify.app](https://soojan-basu.netlify.app/).
* **`testing`**: Staging branch for integration verification before promoting to `main`.
* **`redesign/engineering-lab`**: Active redesign branch featuring interactive labs, 2D/3D hero topology, command palette, and Droste call-stack debugger.
* **Archived designs**: Preserved via tags `archive/developer-os` and `archive/editorial-storyteller` (`git checkout -b <name> archive/<name>` to restore).

### Verification Before Merging
```bash
npm run lint
npm run typecheck
npm run build
PLAYWRIGHT_USE_PRODUCTION=true npm test
```

---

## 3. Resume Synchronization Workflow

Whenever your resume changes (new internship, project, skills, or updated CGPA):

1. **Replace Resume PDF**:
   * Export your updated PDF to [`public/Soojan_Basu_Resume.pdf`](../public/Soojan_Basu_Resume.pdf).
2. **Update the Content Module ([`src/content/portfolio.ts`](../src/content/portfolio.ts))**:
   * `profile`: role, location, introduction, or `avatarUrl`.
   * `experience`: internship roles, deliverables, and tags.
   * `projects`: summaries, bullet points, stack tags, and `repoUrl` / `liveUrl`.
   * `skills`: categorized toolkit items.
   * `education` & `achievements`: degree CGPA, coursework, schooling, and hackathons.
3. **Sync Interactive Lab Metadata ([`src/content/labs.ts`](../src/content/labs.ts))**:
   * Update `projectDomainMap`, `highlightDomainMap`, or `labSpecs` if adding new projects or deliverables.
4. **Verify Locally**:
   ```bash
   npm run check
   ```

---

## 4. Customizing Personal Assets & Tokens

### Portrait Photo
1. Place a portrait image in `public/` (e.g., [`public/Soojan_Basu.jpg`](../public/Soojan_Basu.jpg), kept compact around `~300 KB` for fast mobile loading).
2. Set `avatarUrl: "/Soojan_Basu.jpg"` in [`src/content/portfolio.ts`](../src/content/portfolio.ts).

### Tuning Theme Tokens
Edit `:root` (Obsidian Lab dark) and `:root[data-theme="light"]` (Draftsman Paper light) in [`src/index.css`](../src/index.css) (`--bg`, `--surface`, `--accent-text`, `--signal`). All panels, canvas colors, and modals inherit from those CSS custom properties.

---

## 5. Continuous Deployment via Netlify

Live deployment: **[https://soojan-basu.netlify.app/](https://soojan-basu.netlify.app/)**

1. Netlify watches `main` on GitHub (`MasterSoojan/Soojan-Basu`).
2. Pushing to `main` triggers `npm run build` and deploys `dist/` atomically to Netlify's Edge CDN.
