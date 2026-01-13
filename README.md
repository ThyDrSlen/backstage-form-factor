# Form Factor Backstage POC

Backstage developer portal POC for Form Factor.

## Local dev

```sh
yarn install
yarn start
```

Notes:
- Catalog entities are loaded from the public `ThyDrSlen/form-factor` repo via URLs (see `app-config.yaml`).
- `/create` (Scaffolder) is enabled only if `isolated-vm` can load. Set `BACKSTAGE_ENABLE_SCAFFOLDER=false` to force-disable.
- `isolated-vm` is treated as an optional dependency; if it fails to build, install still succeeds and Scaffolder stays disabled.

## TechDocs

This POC uses `techdocs.generator.runIn: local`, so the runtime needs MkDocs available.

Local install:

```sh
python3 -m pip install mkdocs mkdocs-techdocs-core
```

System-level docs:
- Add a `System` entity in the Form Factor repo and move `backstage.io/techdocs-ref: dir:.` to that entity (so docs represent the whole system, not just the app).

## Render deployment (shareable URL)

This repo includes a Dockerfile that builds Backstage and installs MkDocs tooling for TechDocs.

Local docker run:

```sh
docker build -t backstage-form-factor .
docker run -p 7007:7007 backstage-form-factor
```

Environment variables to set in Render:
- `APP_BASE_URL`: your public Render URL (e.g. `https://backstage-form-factor.onrender.com`)
- `BACKEND_BASE_URL`: same as `APP_BASE_URL` (single-service deploy)
- `GITHUB_TOKEN` (optional): required only if you want Scaffolder to open PRs in GitHub

Blueprint:
- `render.yaml`
