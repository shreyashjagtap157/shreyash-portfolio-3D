# Shreyash Satish Jagtap — Interactive 3D Portfolio

A separate, 3D-enabled portfolio built with React, Vite 8, Three.js and React Three Fiber. Its procedural WebGL hero scene complements the accessible, responsive portfolio content and is hosted independently from the existing 2D portfolio.

## Project identity

- GitHub repository: https://github.com/shreyashjagtap157/shreyash-portfolio-3D
- Cloudflare Worker: shreyash-portfolio-3d
- Target URL (after first deployment): https://shreyash-portfolio-3d.ssjagtap2016.workers.dev/
- Build output: dist/
- Node.js: 22.12+ (see .nvmrc; CI validates with Node 22)

## Local development

    npm ci
    npm run dev

## Validation and production build

    npm run audit
    npm test
    npm run build
    npm run verify

The unit tests check the chapter registry and shared scroll-state store. The browser verifier starts a Vite preview and checks chapter progression, theme persistence, responsive overflow, mobile navigation, reduced-motion synchronization, WebGL fallback, and axe-core accessibility. GitHub Actions runs these checks and uploads screenshots; it does not deploy.

## Cloudflare deployment

Install and authenticate the Cloudflare CLI, then run:

    npm install --global cf@latest
    cf auth login
    npm run deploy:cloudflare

The deploy script builds the Vite app and deploys dist/ as an assets-only Worker. Keep the package name as shreyash-portfolio-3d. See docs/DEPLOYMENT.md for safeguards.

See docs/PORTFOLIO_DOCS.md for the application architecture, docs/SCENE_SPEC.md for the 3D scene design, and docs/GAP_REPORT.md for the current implementation inventory and verification handoff. Note: the committed lockfile still needs to be regenerated from package.json; use the CI artifact noted in the gap report or regenerate it locally before using npm ci.
