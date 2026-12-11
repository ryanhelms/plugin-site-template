---
type: Architecture
title: Deployment Architecture
description: How plugin websites resolve versions, validate OKF documentation, sync @ryanhelms/* dependencies, and publish static endpoints to Cloudflare.
status: stable
tags: [architecture, cloudflare, ci, provenance]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:00:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Deployment Architecture

Every plugin repository owns its own self-contained workflows under `.github/workflows/`:

1. **`deploy-site.yml`** — Installs dependencies, runs `validate-deploy-config.mjs` (config parity + `@ryanhelms/docs/check` OKF 0.2 conformance + loose-doc CI gate), checks `.rules/sync.mjs --check`, builds Vite static assets, verifies `/version.json` + `/docs.json` + `/docs-index.json` + `/llms.txt`, and deploys via `wrangler deploy` on push to `main`.
2. **`sync-ryanhelms-deps.yml`** — Automatically upgrades `@ryanhelms/tokens`, `@ryanhelms/ui`, and `@ryanhelms/docs` whenever an `@ryanhelms/*` package repository (`ryanhelms/tokens`, `ryanhelms/ui`, `ryanhelms/docs`, `ryanhelms/okf`) publishes a new version or on daily schedule.

## Machine-Readable Endpoints

Every Cloudflare Workers Static Assets deploy exposes deterministic endpoints alongside the SPA UI:

| Endpoint | Purpose |
| :--- | :--- |
| `/version.json` | Resolved plugin version, git commit SHA, build timestamp, and marketplace slug |
| `/docs.json` | Structured OKF 0.2 manifest, navigation tree, graph edges, and SHA-256 digests |
| `/docs-index.json` | Precomputed weighted BM25 inverted search index |
| `/docs-data/<key>.json` | Lazy per-concept HTML, raw OKF Markdown, TOC, and provenance payload |
| `/llms.txt` | Concise agent-discovery index following llmstxt.org |
| `/llms-full.txt` | Full concatenated documentation corpus for single-fetch agent ingestion |

See [Template Overview](../getting-started/overview.md) and [Deployment Configuration](../getting-started/configuration.md) to get started.
