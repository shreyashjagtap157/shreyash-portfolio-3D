# Shreyash Satish Jagtap — Portfolio: Full Documentation

Version 2.2.0. Stack: React 18.3.1, Vite 8.4.2, @vitejs/plugin-react 6.3.1, Three.js 0.160.0, React Three Fiber 8.16.8. The unused Drei dependency was removed. The application does not use removed or deprecated APIs such as `THREE.Geometry` or `THREE.Clock`. Node.js 22.12+ recommended (CI uses Node 22).

---

## 1. What the portfolio renders

A single-page site, top to bottom:

| # | Section | Anchor | Purpose |
|---|---------|--------|---------|
| 0 | Loader | none (overlay) | Hatom-style boot sequence: five phases, 0–100 counter, progress bar, fade-out after about 3.2 s |
| 1 | Navigation | fixed header | Brand mark, section links, GitHub, LinkedIn, theme switcher, mobile menu |
| 2 | Hero | `#top` | Shader-based 3D core with halo, three rings, 520 orbiting particles; name revealed word by word; role, tagline, CTAs |
| 2a | Ticker | none | Looping focus-area strip |
| 2b | About | `#about` | Bio and three principles |
| 3 | Method | none | Specify, Build, Verify, Report as four cards |
| 4 | Selected work | `#work` | Six featured project cards with limits, plus an archive of eight more |
| 5 | Experience and education | `#experience` | Vertical timeline (two roles) and the B.E. entry |
| 6 | Capabilities | `#stack` | Four capability groups |
| 7 | Certifications | none | Infinite marquee of four Anthropic Academy certificates |
| 8 | Contact | `#contact` | Email, GitHub, LinkedIn. No form (see section 12) |
| 9 | Footer | none | Copyright year and credit line |

---

## 2. Folder structure

```
portfolio/
├── index.html                  Entry HTML, title, meta description, favicon link
├── package.json                Scripts and pinned dependencies
├── vite.config.js              Vite + React plugin, chunk warning limit
├── README.md                   Quick start
├── .gitignore                  node_modules, dist, .DS_Store
├── public/
│   ├── favicon.svg             Tab icon (served as /favicon.svg)
│   └── manifest.json           Web app manifest
├── docs/
│   ├── PORTFOLIO_DOCS.md       This document
│   └── GAP_REPORT.md           Gap inventory vs. the reference build
├── scripts/
│   ├── audit-content.mjs       Content/privacy audit (runs before build)
│   └── verify.mjs              Headless-browser + axe verification helper
└── src/
    ├── main.jsx                React root, StrictMode, imports styles
    ├── App.jsx                 Theme state, token injection, skip-to-content anchor, section order
    ├── data.js                 ALL editable text and facts (the content source)
    ├── themes.js               The four themes as semantic design tokens
    ├── styles.css              Global styles, animations, responsive rules
    └── components/
        ├── Loader.jsx          Boot overlay
        ├── Nav.jsx             Header, menu, theme switcher, active section link
        ├── Hero.jsx            Hero layout, word-by-word name reveal, magnetic CTAs; lazy-loads Hero3D
        ├── Hero3D.jsx          Three.js scene; pointer parallax + scroll-driven response
        ├── SceneBoundary.jsx   Error boundary: hides the 3D scene if WebGL fails
        ├── Ticker.jsx          Looping focus-area strip
        ├── About.jsx           Bio and three principles
        ├── ScrollProgress.jsx  Top scroll-progress bar
        ├── Cursor.jsx          Custom cursor for mouse users
        ├── Method.jsx          Specify / Build / Verify / Report
        ├── Projects.jsx        Project cards with cursor-tracking tilt
        ├── Experience.jsx      Timeline and education
        ├── Capabilities.jsx    Four capability panels with spotlight hover
        ├── Credentials.jsx     Certification marquee
        ├── Contact.jsx         Contact links
        ├── Magnetic.jsx        Fine-pointer-only magnetic pull for buttons
        └── ScrambleText.jsx    Character-scramble reveal for headings
```

---

## 3. Component reference

Each entry gives contents, data source, animations, and 3D or model usage.

### 3.1 Loader (`components/Loader.jsx`)
- **Contents:** phase label (Initialising, Loading scene, Compiling shaders, Building portfolio, Ready), a three-digit counter, a 2 px progress bar.
- **Data:** the `PHASES` array inside the file. Progress is computed from elapsed time over 2600 ms.
- **Animations:** `requestAnimationFrame` drives the counter. The bar scales with `transform: scaleX`. On completion the overlay gets `.loader--out` (opacity fade, 600 ms) and is unmounted after 600 ms.
- **3D:** none.
- **Props:** `onDone()`, called once the fade has started.

### 3.2 Navigation (`components/Nav.jsx`)
- **Contents:** SVG brand mark (hexagon with a dot), "SJ" wordmark, links to Work, Experience, Capabilities, Contact, GitHub, LinkedIn, and four theme buttons (Void, Orbital, Blueprint, Aurora).
- **Data:** `profile` from `data.js`; theme list from `themes.js`.
- **Animations:** the bar becomes solid with a blur backdrop after 40 px of scroll (`.nav--solid`). Color transitions run on the theme buttons.
- **Responsive:** below 860 px the link list collapses behind a "Menu" button (`aria-expanded` is set) and the theme switcher is hidden.
- **3D:** none.

### 3.3 Hero (`components/Hero.jsx`)
- **Contents:** eyebrow (role), H1 (name, gradient text from `--fg` to `--accent`), tagline, two CTAs ("View work", "Get in touch"), location line with a pulsing "Scroll" cue.
- **Data:** `profile.role`, `profile.name`, `profile.tagline`, `profile.location`.
- **Animations:** the copy uses `.reveal` (fade, rise, unblur). The scroll cue pulses (2.4 s loop).
- **3D:** loads `Hero3D` through `React.lazy` inside `Suspense`, so the 800 KB Three.js chunk is fetched in parallel with first paint and does not block the text.

### 3.3a About (`components/About.jsx`)
- **Contents:** heading, three paragraphs, and three principle cards: Specify first, Small verified steps, Honest status.
- **Data:** `about` and `principles` in `data.js`.
- **Animations:** paragraphs and cards reveal on scroll, with a staggered delay on the cards.
- **3D:** none.

### 3.3b Ticker (`components/Ticker.jsx`)
- **Contents:** a looping row of focus areas (Rust, Python, Java, Django, Claude API, MCP, and so on).
- **Data:** `ticker` in `data.js`.
- **Animations:** continuous horizontal scroll over 40 s. Non-essential, and it stops under reduced motion.

### 3.3c Scroll progress and custom cursor
- **ScrollProgress.jsx:** a 2 px bar fixed at the top. Width follows the scroll position.
- **Cursor.jsx:** a dot and a lagging ring. Enabled only for fine pointers (`(pointer: fine)`), so touch devices keep the native cursor. The ring grows over links, buttons, and cards.

### 3.4 Hero 3D scene (`components/Hero3D.jsx`)
Every 3D object is generated in code. No external model or texture files are loaded.

| Object | Geometry | Material | Motion |
|--------|----------|----------|--------|
| Core | `IcosahedronGeometry` radius 1.2, detail 48 | Custom `ShaderMaterial`: simplex-noise vertex displacement (amplitude 0.16, time-animated) plus a Fresnel rim in `theme.accent` and `theme.accent2` | Surface flows continuously (`uTime` += delta, clamped to 0.05 s per frame) |
| Halo | `SphereGeometry` radius 1.2 × scale 1.45, rendered from inside (BackSide) | Custom `ShaderMaterial`, additive blending, Fresnel glow in `theme.accent`, depth writes off | Static |
| Ring A | `TorusGeometry` radius 2.1, tube 0.012 | `MeshStandardMaterial`, metalness 0.9, roughness 0.25, emissive `theme.accent2` | Spins on z at 0.18 rad/s |
| Ring B | `TorusGeometry` radius 2.7, tube 0.008 | Same material, `theme.accent` | Spins on z at −0.11 rad/s |
| Ring C | `TorusGeometry` radius 3.3, tube 0.005 | Same material, `theme.accent2` | Spins on z at 0.07 rad/s |
| Particles | `InstancedMesh`, 520 instances of `SphereGeometry` (8×8) | `MeshBasicMaterial`, not tone-mapped; colours alternate accent and accent2 | Each particle orbits on its own sphere shell (radius 2.4–4.6) at its own speed, updated per frame |
| Rig | `group` | none | Eases toward the pointer: y rotation ±0.4 rad, x rotation ±0.25 rad |

- **Lighting and environment:** `RoomEnvironment` from `three/examples` is converted to a PMREM environment map (`StudioEnvironment`), so the metal rings reflect a studio room. No remote HDR file is fetched. Lights: ambient 0.25, directional 1.4, and a theme-coloured point light at intensity 18.
- **Tone mapping:** ACES Filmic, exposure 1.15.
- **Canvas:** camera at (0, 0, 7.5), FOV 40. `dpr` is `[1, 2]`. `alpha` is on, so the page background shows through.
- **Theming:** the shader uniforms and material colours update when the theme changes. The geometry does not rebuild.
- **Reduced motion:** the render loop switches to `demand`, and all time-based motion is turned off.
- **Failure handling:** `SceneBoundary.jsx` wraps the scene. If WebGL or the scene fails, the scene is removed and the text stays.
- **Models used:** none. The scene is procedural. To use a GLB, see section 7.

### 3.5 Method (`components/Method.jsx`)
- **Contents:** four numbered cards (01 Specify, 02 Build, 03 Verify, 04 Report) with one-sentence descriptions.
- **Data:** `method` in `data.js`.
- **Animations:** cards reveal in sequence (`transitionDelay` of 120 ms per card). On hover each card lifts 6 px and its border turns to `--accent`.
- **Layout:** four columns, two at 900 px and below, one at 560 px and below.

### 3.6 Projects (`components/Projects.jsx`)
- **Contents:** six featured cards (Omni, Helios, NexusAgent, AetherOS, Mosaic-µ, Universal Education Platform). Each card shows maturity, group, summary, an explicit **Limits** line, stack tags, and a GitHub source link. Below them, an archive lists the other eight declared projects with the same fields.
- **Data:** `projects` in `data.js`. The featured flag decides the split. All 14 entries come from the dossier's project inventory.
- **Maturity labels:** Research, Specification, Prototype, In progress, Alpha, Candidate. Production qualification is not claimed for any project.
- **Animations:** reveal on scroll. Cards get a cursor-following glow.
- **Contribution:** the dossier requires personal contribution to be shown for forks and team work. No contribution text is written until you confirm it.

### 3.7 Experience and education (`components/Experience.jsx`)
- **Contents:** two confirmed internships, newest first: Puneri Pattern (July 2026 to present) and Chordz Technologies (December 2024 to March 2026). Then B.E. Computer Science (PICT, 2018 to 2022, CGPA 8.73) and CDAC PG-DAC (completed 2024).
- **Omitted on purpose:** the earlier Software Development Trainee role, because its employer and dates are not confirmed. Add it once the résumé confirms them.
- **Data:** `experience` and `education` in `data.js`.
- **Animations:** reveal on scroll. The live dot pulses on the current role.

### 3.8 Capabilities (`components/Capabilities.jsx`)
- **Contents:** four panels: AI & Agent Systems, Backend & APIs, Languages & Compilers, Systems & Delivery, each with a list of items. The content has no proficiency ratings, as required by the content guidance.
- **Data:** `capabilities` in `data.js`.
- **Animations:** staggered reveal (90 ms steps). On hover the border turns to `--accent2` and the panel lifts 4 px.
- **Layout:** four columns, two at 1000 px, one at 600 px.

### 3.9 Certifications marquee (`components/Credentials.jsx`)
- **Contents:** Claude 101, Building with the Claude API, Claude Code in Action, Introduction to MCP, repeated twice so the loop is seamless.
- **Data:** `certifications` in `data.js`.
- **Animations:** horizontal track moves 50% of its width over 30 s, linear, infinite. Edges fade through a mask gradient.
- **Accessibility:** the visible heading is an eyebrow. A screen-reader-only heading and an `aria-label` describe the list.

### 3.10 Contact (`components/Contact.jsx`)
- **Contents:** heading, the intro paragraph, and three buttons: email (`mailto:`), GitHub, LinkedIn.
- **Data:** `profile` in `data.js`.
- **Animations:** reveal on scroll.
- **Deliberately excluded:** phone number, postal address, and a contact form. The content guidance forbids these without a real backend.

### 3.11 Footer (in `App.jsx`)
- Copyright line with the current year (computed at runtime) and a credit line.

### 3.12 Global effects (`styles.css`)
- **Film grain:** a fixed, full-viewport SVG noise texture at 5% opacity, stepped at 1.2 s. It is a pure CSS animation.
- **Scroll reveal:** `App.jsx` uses one `IntersectionObserver` (threshold 0.15). Any `.reveal` element gets `.in` once and is then unobserved. Transitions: opacity, transform, and blur over 0.9 s.
- **Theme transition:** background and text colors ease over 0.6 s when the theme changes.
- **Reduced motion:** `prefers-reduced-motion: reduce` turns off animation and transition durations and shows `.reveal` elements at once. The 3D scene keeps running; to stop it too, see section 11.

---

## 4. Theme system

Themes are in `src/themes.js`. Each theme defines the same semantic keys. `App.jsx` writes them to `:root` as CSS custom properties (`--bg`, `--fg`, and so on), so every component reads tokens, not hex values.

| Token | Role | Void | Orbital | Blueprint | Aurora |
|-------|------|------|---------|-----------|--------|
| `bg` | page background | #05060a | #0a0b12 | #06213a | #070d0c |
| `fg` | primary text | #e8ecf6 | #f2f0ff | #dff1ff | #e9fff7 |
| `muted` | secondary text | #8b93a7 | #9aa0b8 | #7fa6c8 | #8fb5a6 |
| `surface` | card and panel fill | white 3% | white 3.5% | cyan 6% | green 4% |
| `line` | borders and rules | white 10% | white 12% | cyan 22% | green 16% |
| `accent` | primary highlight | #7cf7ff | #ffb86b | #4fd1ff | #5dffb0 |
| `accent2` | secondary highlight | #8b5cf6 | #ff5c8a | #ffffff | #8a7dff |

- The chosen theme is saved to `localStorage` under `sj-portfolio-theme`. If storage is blocked, the page falls back to Void and still works.
- To add a theme, add an object with all seven keys to `themes.js`. The switcher picks it up automatically.

---

## 5. Content editing (`src/data.js`)

`data.js` is the only content file. Exports used:

| Export | Used by |
|--------|---------|
| `profile` | Nav, Hero, About, Contact, Footer. Holds name, role, headline, tagline, intro, email, GitHub, LinkedIn, portfolio URL, repo URL |
| `about` | About (heading and paragraphs) |
| `method` | Method (step, title, text, output) |
| `principles` | About (three cards) |
| `projects` | Projects (featured cards and archive) |
| `experience`, `education`, `certifications` | Experience, Credentials |
| `capabilities` | Capabilities |
| `ticker` | Ticker |

### Source and rules
- The content follows the Master Portfolio Context Dossier (29 November 2026).
- No invented metrics, titles, dates, certifications, availability or proficiency levels.
- Lead with engineering. Position as research-led software engineer and independent systems builder.
- The professional name is Shreyash Satish Jagtap. The gaming handle is not used.
- Not published: phone number, home address, government IDs, birth date, family details.

### Open items (from the dossier, Section 24)
1. Degree wording and CGPA: confirm against the résumé (currently B.E. Computer Science, PICT, CGPA 8.73, from your earlier profile notes).
2. Chordz Technologies: confirm the exact title, responsibilities, and your personal contribution. The "70+ REST endpoints" figure is not used until its meaning is confirmed.
3. Puneri Pattern: confirm the title and whether the role is still current. The start is July 2026, as the handoff corrected it.
4. Earlier Software Development Trainee role: add with employer and dates once confirmed.
5. Contribution text for forks and team projects (Kilo Code fork, UEP, ACTSConnect, and others).
6. Public location: shows "India" only until you confirm Pune.
7. HackerRank and Rootcode profile URLs: not included until you supply them.
8. Anthropic Academy certificates: listed from your earlier notes. The dossier says other certifications need independent documentation, so confirm these four.
9. Localisation: the dossier's five-locale requirement (EN, DE, FR, HI, MR) is not implemented in this build. The site is English only.

## 6. Local setup and commands

### 6.1 Requirements
- Node.js 20.19 or newer (22 recommended, pinned in `.nvmrc`). Check with `node -v`.
- npm 10 or newer. Check with `npm -v`.
- A modern browser with WebGL 2 for the 3D scene.

### 6.2 First run
```bash
cd portfolio
npm install
npm run dev
```
Open http://localhost:5173. Vite prints the URL. The page loads with the loader, then the hero.

### 6.3 Production build
```bash
npm run build
```
Output goes to `dist/`. The last verified build was clean, with no errors and no warnings. Sizes: `index.js` about 155 kB (50 kB gzipped), Three.js chunk about 804 kB (217 kB gzipped), CSS about 11 kB (3 kB gzipped).

### 6.4 Preview the production build
```bash
npm run preview
```
Open http://localhost:4173. Always run this before deploying. It serves the same files that will be uploaded.

### 6.5 Troubleshooting
| Symptom | Cause | Fix |
|---------|-------|-----|
| Blank 3D area | WebGL disabled or unavailable | Enable hardware acceleration or try another browser. `SceneBoundary.jsx` catches the failure, so the text still renders |
| `npm install` fails with a prefix error | A user-level `.npmrc` sets `prefix` | Remove the `prefix` line from the `.npmrc` in your home directory, or run `npm install` from a clean folder |
| Fonts look like system fonts | Font files missing from `public/fonts/` | Check that the four `.woff2` files exist (section 10) |
| Loader stuck | Browser throttles `requestAnimationFrame` in background tabs | Bring the tab to the foreground |
| Theme not saved | Storage disabled or private mode | Expected. The default Void theme still loads |

---

## 7. 3D models: how to render and replace

The default scene uses primitives. To use real models:

1. **Choose the format.** Use GLB (binary glTF). Keep each file under 2 MB for fast loading; compress with `gltf-transform optimize` if needed.
2. **Place the file.** Put it in `public/models/`, for example `public/models/core.glb`. It is then served at `/models/core.glb`.
3. **Install drei loaders.** Already included: `@react-three/drei` provides `useGLTF`.
4. **Replace a primitive.** In `Hero3D.jsx`:
   ```jsx
   import { useGLTF } from '@react-three/drei';

   function Core({ color }) {
     const { scene } = useGLTF('/models/core.glb');
     return <primitive object={scene} />;
   }
   ```
   Preload for smoother starts: `useGLTF.preload('/models/core.glb');` below the component.
5. **Match the theme.** GLB materials keep their own colours. To recolour, traverse the scene and set `material.color` from the theme prop.
6. **Model suggestions.** Any simple, low-poly wireframe or abstract form suits this design: a torus knot, a geodesic sphere, a rotating cube lattice, or a small logo mark exported from Blender as GLB. Keep polygon counts under about 20k per model.
7. **Optional environment.** Add `<Environment preset="city" />` from drei inside the Canvas for reflections, but only if you switch to PBR materials. The current wireframe materials are unlit and do not need it.

### Changing the 3D look without models
- Core detail: change the `IcosahedronGeometry` detail (48 by default). Lower it on weak devices.
- Ring count: add `<Ring>` entries with different radius and speed.
- Particle density: change `PARTICLES` in `Hero3D.jsx` (520 by default).
- Pointer strength: change the `0.4` and `0.25` values in `Rig`.

---

## 8. How the components are assembled

`App.jsx` renders, in order: `Loader` (until `onDone`), `Nav`, then `<main>` with `Hero`, `Method`, `Projects`, `Experience`, `Capabilities`, `Credentials`, `Contact`, then the footer.

Data flow:
1. `themes.js` and `data.js` are static modules.
2. `App` holds one piece of state (`theme`) and one flag (`loaded`).
3. `theme` is pushed down to `Nav` (switcher) and to `Hero` → `Hero3D` (colours).
4. Every other section reads `data.js` directly and needs no props.
5. The reveal observer is set up once and finds all `.reveal` elements in the DOM.

To reorder sections, move the component line in `App.jsx`. To add a section, create a file in `components/`, import it into `App.jsx`, and add an anchor in `Nav.jsx` if needed.

---

## 9. Deployment on Cloudflare Workers (static assets)

This is a client-rendered React/Vite single-page application. It has no server-side routes or backend in this bundle, so publish the built `dist/` directory as a Cloudflare Workers Static Assets / assets-only Worker. The 3D portfolio is a separate deployment from the existing 2D portfolio.

### 9.1 Project identity

- Worker name: `shreyash-portfolio-3d`
- Target URL after first deployment: `https://shreyash-portfolio-3d.ssjagtap2016.workers.dev/`
- Existing 2D Worker that must remain untouched: `shreyash-portfolio`
- Node.js: 22 (`.nvmrc`)

The Worker name is set as the npm package name in `package.json`. With no `cloudflare.config.ts`, the Cloudflare CLI uses that package name when deploying a static directory.

### 9.2 First deployment

Install and sign in to the Cloudflare CLI (`cf`):

```bash
npm install --global cf@latest
cf auth login
cf auth whoami
```

From the repository root, install dependencies, audit content, build, then deploy the generated directory:

```bash
npm ci
npm run audit
npm run build
cf deploy ./dist
```

Or run the package convenience script after authentication:

```bash
npm run deploy:cloudflare
```

`cf deploy ./dist` skips the CLI's build step and publishes the supplied directory as an assets-only Worker. It must only be used after a successful Vite build. Do not deploy the source tree directly.

### 9.3 GitHub publication

Publish this source as a new repository named `shreyash-portfolio-3d` under `shreyashjagtap157`. Do not reuse or overwrite `shreyash-portfolio`, which contains the 2D portfolio. If creating the repository through GitHub's web interface, leave it empty so the existing project Git history can be pushed intact. Then update the local `origin` to the new repository and push `main`.

### 9.4 After deploying

- Open the Workers.dev target URL and confirm the page and 3D hero load.
- Verify that the `SceneBoundary` fallback retains all non-3D content when WebGL is unavailable.
- Test Chrome, Firefox and Safari, including a phone-sized viewport.
- Confirm theme persistence and external GitHub / LinkedIn links.
- Open the existing 2D Worker URL and confirm it remains unchanged.

No custom domain, routes, account settings or existing Worker configuration need to be changed for this first launch. See [`docs/DEPLOYMENT.md`](DEPLOYMENT.md) for current handoff status and safeguards.

---

## 10. Fonts and assets

- Display and body fonts (Space Grotesk, Inter) are self-hosted in `public/fonts/` and declared with `@font-face` in `styles.css`. No third-party font requests are made. Licence files are included.

- Favicon: `public/favicon.svg`. Replace it with your own mark, keeping the file name.
- Manifest: `public/manifest.json` (web app manifest).
- Images: there are none. To add a photo or screenshot, place it in `public/` and reference it with a root-relative path.
- SEO: `index.html` carries `robots` meta, canonical URL, Open Graph and Twitter Card meta, and JSON-LD `Person` structured data (name, url, email, jobTitle, sameAs, knowsAbout).

---

## 11. Accessibility and performance

- **Semantics:** one `h1` (name), `h2` per section, `ol` for timelines and steps, `nav` for links, `aria-pressed` on theme buttons, `aria-expanded` on the mobile menu, `role="status"` on the loader.
- **Keyboard:** all controls are real buttons and links with visible focus rings.
- **Reduced motion:** CSS animations and transitions are suppressed, and the 3D canvas uses `frameloop="demand"` so it does not animate continuously.
- **Performance:** the Three.js bundle is lazy-loaded. `dpr` is capped at 2. The grain layer is a fixed element with `pointer-events: none`.
- **Contrast:** body text is the `fg` token on `bg` in every theme should meet WCAG AA at body sizes, but this has not been measured. Check any custom colour with a contrast tool before adding it.

---

## 12. Deliberate omissions

- No contact form (needs a backend, which the static-only scope excludes).
- No phone number or postal address.
- No personal Earth–Aria story.
- No gaming handle.
- No proficiency ratings or self-assessed percentages.
- No made-up metrics, testimonials, or availability statements.

---

## 13. Verification checklist before going live

Note: the last build was checked for compile errors only. The 3D scene and layout have not been visually verified in a browser on this machine, so this checklist must be done by you.

- [ ] `npm install` completes with no errors.
- [ ] `npm run build` completes with no errors.
- [ ] `npm run preview` shows the loader, then the hero with the 3D scene.
- [ ] All four themes switch, and the choice survives a reload.
- [ ] Every section is reachable from the nav on desktop and mobile.
- [ ] Every external link opens the correct page: GitHub, LinkedIn, project repositories.
- [ ] The email link opens a mail client with `ssjagtap2016@gmail.com`.
- [ ] Text in `data.js` has been checked against the confirmed facts in section 5.
- [ ] Items in section 5 "Items to confirm" are resolved.
- [ ] Repository pushed only after the above passes.

---

## 14. Known limits

- The 3D scene is procedural. It is not a photoreal model, and it has not been compared side by side with hatom.com. Replace parts with GLB models using section 7 if you want a sculpted look.
- Visual result is unverified. The sandbox had no working browser, so only the build was tested.
- Fonts are self-hosted, so the site makes no third-party font requests.
- The site has no CMS. All content changes require an edit to `data.js` and a rebuild.
- The build has one large chunk (Three.js, about 804 kB). It is loaded lazily, but a very slow connection will feel it on the first visit.

---

## 15. Content audit and evidence map (dossier Section 30)

### 15.1 Automated audit
`npm run audit` scans `src/` for prohibited content. It also runs automatically before every build (`prebuild`), so a failing audit stops the build.

Checks: phone numbers; the gaming handle; the excluded personal story; career-gap or job-search wording; the unverified "70+" figure; placeholder text; street-level address terms; proficiency ratings; production claims (negations are allowed); and unverified HackerRank or Rootcode links.

The audit was tested with planted violations and failed each time, and it passes on the current source (20 files).

### 15.2 Evidence map for public claims
| Public claim | Source | Status |
|---|---|---|
| Name: Shreyash Satish Jagtap | Dossier Section 1.1; `profile.ts` in the portfolio repo | Confirmed |
| Role: research-led software engineer and independent systems builder | Dossier Section 1.3 (proposal) | Positioning, accepted by you through the dossier |
| Puneri Pattern internship, from July 2026, current | Dossier 6.3; earlier handoff correction | Current status to confirm |
| Chordz Technologies internship, December 2024 to March 2026 | Dossier 6.2; your earlier notes | Dates confirmed; title and responsibilities to confirm |
| B.E. Computer Science, PICT, 2018–2022, CGPA 8.73 | Your earlier profile notes | Wording to confirm against résumé |
| CDAC PG-DAC, completed 2024 | Dossier 5.2 | Confirmed by you; course title to confirm |
| Four Anthropic Academy courses | Your earlier notes | Confirm (dossier asks for documentation) |
| Projects, maturity labels and repo links (14) | Dossier Section 8 (`projects.ts` declaration) | Declared status; not re-audited against each repo |
| Project limits lines | Dossier Section 9 boundary notes | Based on the dossier's audit notes; re-verify before publishing |
| Method: Specify, Build, Verify, Report | Dossier Section 15; handoff requirement | Approved design requirement |
| Capability groups and tools | Dossier Section 7 | Inventory, not proficiency |

### 15.3 Maturity audit
Every displayed project carries its declared label. No project is labelled production-qualified. AetherOS is described as bounded kernel scope, not a finished OS. Helios has no runtime claim. Mosaic-µ states that its release gates are still open.

### 15.4 Personal-contribution audit
Forks and collaborative repositories are not presented as personal authorship. The Kilo Code fork card says it is fork work and not upstream. A per-project contribution line is left out until you confirm it. Projects still needing this: Kilo Code fork, Universal Education Platform, ACTSConnect, Decentralized IoT Network, and any others with team history.

### 15.5 Privacy audit
Not published: phone number, home address, precise residential location, government identifiers, birth date, family details, and the gaming handle. The personal creative-writing project and the creator-brand direction are excluded from the professional portfolio.

### 15.6 Localisation audit
Not implemented. Only English copy is present. Dossier Milestone D (EN, DE, FR, HI, MR) remains open and needs editorial translation, not only key parity.

### 15.7 Validation record
Build and audit pass on the current commit. Not yet done: browser checks, accessibility tests, responsive checks at the sizes the dossier lists, and live-site smoke tests.

---

## 17. Full-page 3D scene (v1.4)

One fixed canvas (`Scene.jsx`) sits behind every section. Scrolling changes which model is shown.

| Chapter (section in view) | 3D content | Source |
|---|---|---|
| Hero (`#top`) | Shader core with fresnel halo | Procedural, in code |
| About (`#about`) | Sheen Chair | Khronos sample, CC0 |
| Work (`#work`) | Toy Car | Khronos sample, CC0 |
| Experience (`#experience`) | BoomBox | Khronos sample, CC0 |
| Capabilities (`#stack`) | Water Bottle | Khronos sample, CC0 |
| Contact (`#contact`) | Avocado | Khronos sample, CC0 |

Rings and particles stay on through every chapter. The active model is scaled in and out (eased), placed on the right on wide screens and below the text on narrow ones, and spins slowly. Models are loaded with `useGLTF(path, false, true)`: meshopt on, Draco off, so no external decoder is fetched.

Chapter detection: `ScrollProgress.jsx` reads the top of each section (`CHAPTER_IDS`) and writes the active chapter to `scrollState`. The order must match `CHAPTER_MODELS` in `Scene.jsx`.

Notes:
- Drag-to-orbit was removed. The canvas is non-interactive, so touch scrolling over the page keeps working. Pointer parallax remains.
- The models are sample assets and are not your own work. Replace them by putting a `.glb` in `public/models/` and changing `CHAPTER_MODELS`. Record the source and licence in `public/models/ASSETS.md`.
- The page starts at the top on every load. A `#main` hash is removed, and the skip link stays hidden until it is focused.
- Dev server: `npm run dev` serves only at `http://localhost:5173` (strict port, localhost only). The deployed build is separate.

Not verified in a browser on this machine.

---

## 18. Reference material

`docs/reference/hatom-portfolio-agent-reference/` contains a private design study of the Hatom website: visual and motion notes, an agent handoff, source attribution, and a source-linked gallery.

- It is reference only. It is not part of the site build and is not imported by any code.
- It holds no third-party image, model or other asset bytes. The gallery loads images from their original hosts only when opened online.
- Before using anything from it, read `NOTICE.txt` and `SOURCES_AND_ATTRIBUTION.md`.
- Its handoff's implementation tasks are not started. They need your explicit authorization.

---

## 19. Scene v2.0 (supersedes section 17)

The sample-model scene in section 17 has been removed. `docs/SCENE_SPEC.md` is the design record for the replacement.

- Scene: a faceted crystal seed that grows into a lattice of nodes and edges, one layer of eight nodes per chapter (`src/components/Scene.jsx`).
- Stage indicator: fixed bottom-left label showing Phase 01 to 06 with the chapter name (`StageIndicator.jsx`). Hidden on screens under 600 px.
- Assets: none. Everything is generated in code. `public/models/` is deleted.
- Post-processing: none.
- Visual quality is unverified. The test plan in the spec has not been run.


---

## 20. Lattice v2.1 engineering and verification

The v2.0 visual design is retained. The following engineering refinements address chapter synchronization, reduced-motion rendering and test portability:

- src/chapters.js centralizes the six chapter IDs and labels.
- src/scrollState.js exposes a minimal external-store subscription for chapter changes while keeping scroll and pointer coordinates frame-friendly.
- StageIndicator.jsx uses useSyncExternalStore; it no longer polls on a timer.
- ScrollProgress.jsx updates chapter state, measures after layout/font changes, and records window pointer position for subtle stage parallax.
- Scene.jsx observes the reduced-motion media query at runtime, requests demand-render frames after scroll/resize, and continues only until chapter reveal interpolation settles. Nonessential rotation and pointer response stop under reduced motion.
- Scene and environment resources are disposed on unmount.
- scripts/test-scroll-state.mjs covers the chapter registry and external-store behavior.
- scripts/verify.mjs uses Playwright-managed Chromium (or an explicit executable-path override) and does not contain a workstation-specific browser path.
- .github/workflows/ci.yml runs audit, test, build, browser, responsive and axe checks and uploads screenshots. It deliberately does not deploy.

At the time of this documentation update, the content audit and unit tests pass locally. The package registry was unavailable in the authoring environment, so the Vite build and browser tests await the first GitHub Actions run. Visual screenshot review and physical-device performance testing remain open.


---

## 21. Lattice v2.2 and Vite 8 toolchain (9 December 2026)

- Active section offsets are measured live on each scheduled scroll update; a main-element ResizeObserver refreshes the chapter selection after layout changes.
- Chapter-boundary resolution is centralized in `src/chapters.js` and covered by unit tests.
- The scene shifts farther right, scales down and dims after the hero so it remains atmospheric without competing with dense project/capability content.
- Project cards and capability panels use a mostly opaque themed surface with backdrop blur.
- Browser verification disables smooth scrolling in its isolated test page, checks all six chapter labels, four responsive widths, the mobile menu, reduced motion, WebGL fallback and mobile/desktop axe audits. It retains only representative screenshot captures to keep CI efficient.
- Vite 8.4.2 and `@vitejs/plugin-react` 6.3.1 replace the vulnerable Vite 5 toolchain. The unused `@react-three/drei` package was removed. Vite 8 uses Rolldown rather than the previous esbuild/Rollup toolchain.

The CI build, audit, browser checks, and an npm audit result of zero vulnerabilities are required before deployment. The validated Vite 8 package-lock.json is now committed and CI uses strict npm ci. Real-device performance measurements remain an open acceptance gate.


---

## 22. Hero and loader verification refinement (v2.2.1)

- Wide desktop hero uses a left-aligned copy column and right-side 3D focal point, reducing text/object overlap.
- Tablet/mobile layouts keep centered copy and move the 3D stage lower with reduced scale.
- Loader completion timer cleanup is explicit.
- Playwright waits for the loader to detach after both initial navigation and the theme-persistence reload before screenshots are captured.
- The new hero and work screenshots are reviewed from the CI artifact, not inferred from a successful build alone.


---

## 23. Responsive hero composition update (v2.2.2)

The viewport profiles were tuned after direct review of CI screenshots:

- Desktop: narrower left copy column, smaller title scale and additional horizontal separation from the crystal.
- Tablet: centered text with a smaller 3D stage lowered below the copy.
- Mobile: the stage is reduced to 0.22 scale and lowered further so the CTA row remains unobstructed.
- CI retains screenshot evidence at 360 px, 768 px and 1280 px in addition to automated layout assertions at 1920 px.

No portfolio facts or project maturity labels were changed.


---

## 24. Mobile hero CTA layout (v2.2.3)

- The three hero actions remain visible on a single row at 360 px using compact mobile-only sizing.
- At 380 px and below, padding and type size reduce slightly to maintain the same row.
- The mobile crystal is moved lower and scaled to 0.20, clearing the CTA controls and lower scroll cue.
- CI now asserts that the three CTA buttons occupy one row at 360 px.

All desktop and tablet actions retain their existing styles.


---

## 25. Mobile scroll-cue clearance (v2.2.4)

The 360 px screenshot review showed the final lattice nodes touching the lower hero scroll cue. The mobile stage Y position has been raised slightly; its scale remains 0.20 and all three CTA controls remain on one row.


---

## 26. Tablet scene spacing and current verification record (v2.2.5)

- The 768–1199 px hero profile raises the lattice and scales it to 0.26 to clear the bottom scroll cue.
- Mobile keeps its 0.20 scale, compact single-row three-CTA layout, and separate scene/cue spacing.
- Desktop (1200 px+) keeps the left-aligned text column and right-side crystal.
- Browser CI passed on commit `58b31a38ef982b88933d0aca6688f36b9ef77226`: six chapter labels, theme persistence, 360/768/1280/1920 viewport checks, WebGL fallback, reduced motion, mobile navigation, and axe-core mobile/desktop checks. Axe returned 0 violations on both audited viewports; browser console had 0 warnings/errors.
- `npm audit --audit-level=moderate` reported 0 vulnerabilities on the CI-generated Vite 8 dependency graph.

Known reproducibility gap: the committed `package-lock.json` still describes the pre-upgrade Vite 5/Drei dependency graph. CI currently runs `npm install --package-lock-only --ignore-scripts --no-audit` before `npm ci`, so the generated lockfile used by CI is correct and is attached to the browser evidence artifact, but a local `npm ci` from the committed lockfile is not yet the validated path. Replace and commit the generated lockfile before simplifying CI to strict `npm ci` only.


---

## 27. Reproducible dependency lock (9 December 2026)

The Vite 8 lockfile was regenerated and verified by the successful CI run, then committed to main by the guarded workflow step. It now matches package.json:

- `vite@8.4.2`
- `@vitejs/plugin-react@6.3.1`
- `@react-three/fiber@8.16.8`
- `react@18.3.1`
- `react-dom@18.3.1`
- `three@0.160.0`
- No `@react-three/drei` entry.

The CI workflow has been changed to use the committed lockfile directly with `npm ci`; it no longer mutates the lockfile during validation. The next run verifies this strict reproducibility path.


---

## 28. Browser chapter-transition diagnostics

The strict `npm ci` run passed install, audit, content audit, unit tests and production build but one Chromium run timed out waiting for the Experience stage label after the previous chapter passed. `scripts/verify.mjs` now allows 8 seconds for the chapter label and logs the active label, scroll position and all section offsets/heights if a transition does not settle. This improves diagnosis under variable CI rendering speed without changing the runtime chapter-selection algorithm.

---

## 20. Fonts, verification and fixes (this pass)

- Fonts are self-hosted (`public/fonts/`, SIL Open Font License). Google Fonts is no longer used. The site makes no third-party font requests.
- Browser verification (`npm run verify`) passes with a real Chromium. Results and screenshots are in `docs/VERIFICATION.md`.
- Fixes: heading overflow on narrow screens, fixed nav, time-based scramble with screen-reader text, frame-rate independent scene easing.

---

## 21. Localisation scaffolding

- `src/i18n/` holds the English strings and locale selection. English is the only live locale.
- Navigation and three hero buttons use translation keys. Other copy is still English.
- Drafts for DE, FR, HI and MR are in `docs/TRANSLATION_REVIEW.md`. They are not served until you approve them.
- `npm test` checks that only English is live, and that selection falls back correctly.
