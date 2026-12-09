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

## Create and push the new GitHub repository

Create a **new public repository** named `shreyash-portfolio-3d` under `shreyashjagtap157` (do not reuse `shreyash-portfolio`). Keep the repository empty when creating it; this bundle already contains Git history.

Then from the checked-out project directory, replace the bundle's local `origin` with the new GitHub repository and push the existing `main` history:

```bash
git remote remove origin
git remote add origin https://github.com/shreyashjagtap157/shreyash-portfolio-3d.git
git push --set-upstream origin main
```

The repository name should be exactly `shreyash-portfolio-3d` to keep the code, Worker and URL naming consistent.

## Deployment safeguards

- Deploy only this project's `dist/` directory to `shreyash-portfolio-3d`.
- Do not change, delete, rename or overwrite the existing `shreyash-portfolio` Worker.
- Do not copy this code into the 2D portfolio repository.
- Do not add a custom domain or route as part of the first deployment; the `workers.dev` URL is sufficient.
- Rebuild after source changes before deploying. Never deploy the source tree as if it were the Vite build output.
- Confirm the published site loads the hero text when WebGL is unavailable; `SceneBoundary` is intended to preserve the non-3D content.

## Known validation and publication status for this handoff

This handoff updates the repository identity and provides the deployment procedure. It does **not** claim that the build, GitHub publication or Cloudflare deployment has completed.

Verified account state during this handoff:

- Cloudflare authentication is connected to `ssjagtap2016@gmail.com` and the account/subdomain above.
- The existing `shreyash-portfolio` Worker is present.
- A lookup for `shreyash-portfolio-3d` returned `404` (not created yet).
- A lookup for `shreyashjagtap157/shreyash-portfolio-3d` returned GitHub `404` (repository not created yet).
- The installed GitHub connector does not expose a create-repository operation, and this runtime has no authenticated Git push credential. Create the empty public repository in GitHub first, then push the prepared Git history.
- `npm ci` could not complete because this environment could not resolve `registry.npmjs.org`; Vite is not installed, so no `dist/` build exists. The Cloudflare CLI is also not installed here. The content audit and JSON metadata checks passed, but there is no deployable build to upload.

Re-run the validation commands above before publishing. Do not create a placeholder Worker: deploy only after the Vite build succeeds.

## Official Cloudflare references

- [Install and sign in to Cloudflare CLI](https://developers.cloudflare.com/cf/get-started/)
- [Deploy a static assets directory](https://developers.cloudflare.com/cf/projects/)
- [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)
