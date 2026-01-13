# Backstage Form Factor POC Fixes Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make the Backstage POC shareable on a hosted URL (Render) with portable catalog locations, working TechDocs, and a path to re-enabling Scaffolder.

**Architecture:** Keep a single Backstage backend service (serving the built frontend via `@backstage/plugin-app-backend`). Use URL-based catalog locations pointing at the public `ThyDrSlen/form-factor` repo. For TechDocs, keep `local` generation but ensure the deployment environment includes `mkdocs` + `mkdocs-techdocs-core`. Re-enable Scaffolder only when `isolated-vm` is available, with clear logs when it isn’t.

**Tech Stack:** Backstage (frontend + backend), GitHub integrations, TechDocs (MkDocs), Render (Docker deploy).

---

### Task 1: Make catalog locations portable (GitHub URLs)

**Files:**
- Modify: `app-config.yaml`

**Steps:**
1. Replace absolute file targets under `catalog.locations` with `type: url` targets pointing at `raw.githubusercontent.com/ThyDrSlen/form-factor/<branch>/...`.
2. Keep example locations, but clearly separate “demo/example” vs “Form Factor” sources.
3. Verify by starting Backstage and checking `/catalog` shows Form Factor entities.

**Manual verification:**
- Run: `yarn start`
- Expected: Form Factor entities load without local file paths.

---

### Task 2: Re-enable Scaffolder backend safely (conditional)

**Files:**
- Modify: `packages/backend/src/index.ts`

**Steps:**
1. Add a small runtime probe to detect whether `isolated-vm` can be required.
2. If available, enable:
   - `@backstage/plugin-scaffolder-backend`
   - `@backstage/plugin-scaffolder-backend-module-github`
   - `@backstage/plugin-scaffolder-backend-module-notifications`
3. If unavailable, log a warning and continue starting backend so the portal remains usable.

**Manual verification:**
- Run: `yarn start`
- Expected: `/create` works when `isolated-vm` is present; otherwise a clear warning is logged and the app still runs.

---

### Task 3: Make TechDocs work in deployment

**Files:**
- Modify: `app-config.yaml`
- (Optional) Add: `Dockerfile` (if using Render Docker deploy)

**Steps:**
1. Keep `techdocs.generator.runIn: local` (Render can’t run Docker-in-Docker on Node services).
2. Ensure deployment image contains:
   - `python3`, `pip`
   - `mkdocs`
   - `mkdocs-techdocs-core`
3. Verify TechDocs renders for the system-level entity once the Form Factor catalog has a `System` with `backstage.io/techdocs-ref: dir:.`.

**Manual verification:**
- Open: `/docs`
- Expected: docs render without “generator not available” errors.

---

### Task 4: Add Render deployment artifacts and docs

**Files:**
- Add: `Dockerfile`
- Add: `render.yaml` (optional convenience)
- Modify: `README.md`

**Steps:**
1. Add a Dockerfile that:
   - Installs JS deps
   - Builds Backstage (`yarn build:all`)
   - Installs MkDocs tooling
   - Runs backend with production config
2. Document required env vars in README:
   - `APP_BASE_URL`, `BACKEND_BASE_URL`
   - `GITHUB_TOKEN` (optional for Scaffolder PR creation)
3. Configure backend to listen on `PORT` for Render.

**Manual verification:**
- Build: `docker build -t backstage-form-factor .`
- Run: `docker run -e PORT=7007 -p 7007:7007 backstage-form-factor`
- Expected: app loads and serves from backend.

