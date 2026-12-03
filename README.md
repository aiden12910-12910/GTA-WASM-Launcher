# GTA WASM Launcher

A static, local-first launcher shell for your own browser-based game projects.

## Current features

- Responsive game library for GTA 1, GTA 2, GTA 3 and Vice City.
- Configure the URL of each project you control.
- Project URLs are stored in this browser's `localStorage`.
- Launches configured projects in a new tab.
- Basic browser and origin-storage information.
- No game files, game assets, engines or copyrighted content are included.

## Run locally

You can open `index.html` directly for a quick preview. For best browser compatibility, serve the folder over HTTP:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Configure projects

1. Open **Settings**.
2. Paste the HTTPS URL of each deployed browser project.
3. Save settings.
4. Select **Launch Project** on a connected game card.

The launcher does not copy, upload, or modify game files. Each game remains a separate project with its own engine, settings and save implementation.

## Deploy to Cloudflare Pages

This is a static site; no build step is required.

- Production branch: `main`
- Build command: leave empty
- Build output directory: `/`

Connect the repository to Cloudflare Pages and deploy.

## Planned milestones

1. **v0.1** — Library shell, project URL configuration, responsive UI.
2. **v0.2** — Per-project health checks and connection diagnostics.
3. **v0.3** — Consistent settings hand-off where supported by each game.
4. **v0.4** — Per-project save-management links and backup guidance.
5. **v0.5** — More detailed browser capability and storage diagnostics.

CPU/RAM telemetry is intentionally not presented as exact: ordinary browser pages do not have general access to system-wide CPU and memory usage.

## Important

Only use game files and project builds you have permission to use. This repository does not distribute game assets.
