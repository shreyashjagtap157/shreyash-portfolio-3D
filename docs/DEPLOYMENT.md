# 3D Portfolio — GitHub and Cloudflare deployment

## Identity and separation

This repository is the **3D-enabled portfolio**, separate from the existing 2D portfolio.

| Resource | Intended identity |
|---|---|
| GitHub repository | `https://github.com/shreyashjagtap157/shreyash-portfolio-3d` |
| Cloudflare Worker | `shreyash-portfolio-3d` |
| Workers.dev URL | https://shreyash-portfolio-3d.ssjagtap2016.workers.dev/ |
| Cloudflare account | `Ssjagtap2016@gmail.com's Account` |
| Workers.dev subdomain | `ssjagtap2016` |

The existing Worker `shreyash-portfolio` at `https://shreyash-portfolio.ssjagtap2016.workers.dev/` is the 2D portfolio and must remain unchanged. Do not deploy this project under that Worker name.

## Application deployment model

This is a client-rendered React/Vite single-page application. The production output is `dist/`. It has no server-side routes or backend in this bundle, so deploy the generated directory as a Cloudflare Workers Static Assets / assets-only Worker. No Wrangler configuration is present or required for the documented `cf deploy ./dist` flow.

Cloudflare CLI uses the `name` in `package.json` as the Worker name when `cloudflare.config.ts` is absent. That name is intentionally set to `shreyash-portfolio-3d`.

## First deployment

Use Node.js 22 as pinned by `.nvmrc`.

1. Install the Cloudflare CLI (Cloudflare documents `cf` 1.0 as the recommended CLI):

   ```bash
   npm install --global cf@latest
   ```

2. Authenticate in the browser and select the intended Cloudflare account:

   ```bash
   cf auth login
   ```

3. Install dependencies, run the content audit, build and deploy:

   ```bash
   npm ci
   npm run audit
   npm run build
   cf deploy ./dist
   ```

   Or run the package script, which performs the build first:

   ```bash
   npm run deploy:cloudflare
   ```

4. Verify the production site at:

   https://shreyash-portfolio-3d.ssjagtap2016.workers.dev/

5. Check that the existing 2D site remains available at:

   `https://shreyash-portfolio.ssjagtap2016.workers.dev/`

Cloudflare's static-directory deploy form skips its own build and deploys the supplied directory as an assets-only Worker. The CLI uses the `package.json` name for the Worker when no `cloudflare.config.ts` exists. See the official guides linked below.

## GitHub repository

The separate public repository already exists at https://github.com/shreyashjagtap157/shreyash-portfolio-3D. The main branch contains the procedural Lattice implementation and its current scene specification. Continue on this repository; do not create another repository or reuse the 2D portfolio repository.

GitHub Actions runs dependency installation, audit, unit tests, the production build, Playwright browser checks, axe-core accessibility checks, and responsive screenshot capture. It has no Cloudflare deployment step.

## Deployment safeguards

- Deploy only this project's `dist/` directory to `shreyash-portfolio-3d`.
- Do not change, delete, rename or overwrite the existing `shreyash-portfolio` Worker.
- Do not copy this code into the 2D portfolio repository.
- Do not add a custom domain or route as part of the first deployment; the `workers.dev` URL is sufficient.
- Rebuild after source changes before deploying. Never deploy the source tree as if it were the Vite build output.
- Confirm the published site loads the hero text when WebGL is unavailable; `SceneBoundary` is intended to preserve the non-3D content.

## Known validation and publication status (9 December 2026)

- The GitHub repository is published and its main branch is maintained with fast-forward commits.
- The content audit and dependency-free scroll-state unit tests pass locally.
- Package installation in the authoring environment could not resolve registry.npmjs.org, so the local Vite build and browser suite remain unverified. GitHub Actions is configured to run those checks on the remote runner.
- The Cloudflare Worker shreyash-portfolio-3d has not been created or deployed by this work. The existing 2D Worker shreyash-portfolio remains untouched.
- No Cloudflare resource, domain, secret, route or deployment was changed.

Do not create a placeholder Worker. Deploy only after the Vite production build succeeds, browser evidence is reviewed, and a separate deployment action is explicitly authorized.

## Official Cloudflare references

- [Install and sign in to Cloudflare CLI](https://developers.cloudflare.com/cf/get-started/)
- [Deploy a static assets directory](https://developers.cloudflare.com/cf/projects/)
- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
