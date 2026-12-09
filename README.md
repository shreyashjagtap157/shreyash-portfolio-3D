# Shreyash Satish Jagtap — Interactive 3D Portfolio

A separate, 3D-enabled portfolio built with React, Vite, Three.js and React Three Fiber. Its procedural WebGL hero scene complements the accessible, responsive portfolio content; it is intended to be hosted independently from the existing 2D portfolio.

## Project identity

- GitHub repository: https://github.com/shreyashjagtap157/shreyash-portfolio-3d
- Cloudflare Worker: `shreyash-portfolio-3d`
- Target URL (after first deployment): https://shreyash-portfolio-3d.ssjagtap2016.workers.dev/
- Build output: `dist/`
- Node.js: 22 (see `.nvmrc`)

## Local development

```bash
npm ci
npm run dev
```

## Validation and production build

```bash
npm run audit
npm run build
```

## Cloudflare deployment

Install and authenticate the Cloudflare CLI, then run:

```bash
npm install --global cf@latest
cf auth login
npm run deploy:cloudflare
```

The deploy script builds the Vite app and deploys `dist/` as an assets-only Worker. With no `cloudflare.config.ts`, Cloudflare CLI takes the Worker name from `package.json`; keep that package name as `shreyash-portfolio-3d`. See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the full procedure and safeguards.

See [`docs/PORTFOLIO_DOCS.md`](docs/PORTFOLIO_DOCS.md) for the application architecture and [`docs/GAP_REPORT.md`](docs/GAP_REPORT.md) for the current implementation inventory.
