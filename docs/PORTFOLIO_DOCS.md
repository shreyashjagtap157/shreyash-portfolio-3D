# Shreyash Satish Jagtap — Portfolio: Full Documentation

Version 1.0.0. Stack: React 18.3.1, Vite 5.4.11, Three.js 0.160.0, React Three Fiber 8.16.8, Drei 9.114.0. Node.js 20.19+ or 22 recommended (tested with Node 22.23.5, npm 10.9.9).

---

## 1. What the portfolio renders

A single-page site, top to bottom:

| # | Section | Anchor | Purpose |
|---|---------|--------|---------|
| 0 | Loader | none (overlay) | Hatom-style boot sequence: five phases, 0–100 counter, progress bar, fade-out after about 3.2 s |
| 1 | Navigation | fixed header | Brand mark, section links, GitHub, LinkedIn, theme switcher, mobile menu |
| 2 | Hero | `#top` | 3D scene (wireframe core, two rings, six orbiting octahedra, particle field), name, role, tagline, CTAs |
| 3 | Method | none | Specify, Build, Verify, Report as four cards |
| 4 | Selected work | `#work` | Project cards: Omni, NexusAgent |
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
│   └── favicon.svg             Tab icon (served as /favicon.svg)
├── docs/
│   └── PORTFOLIO_DOCS.md       This document
└── src/
    ├── main.jsx                React root, StrictMode, imports styles
    ├── App.jsx                 Theme state, token injection, scroll reveal, section order
    ├── data.js                 ALL editable text and facts (the content source)
    ├── themes.js               The four themes as semantic design tokens
    ├── styles.css              Global styles, animations, responsive rules
    └── components/
        ├── Loader.jsx          Boot overlay
        ├── Nav.jsx             Header, menu, theme switcher
        ├── Hero.jsx            Hero layout; lazy-loads Hero3D
        ├── Hero3D.jsx          Three.js scene (React Three Fiber)
        ├── Method.jsx          Specify / Build / Verify / Report
        ├── Projects.jsx        Project cards
        ├── Experience.jsx      Timeline and education
        ├── Capabilities.jsx    Four capability panels
        ├── Credentials.jsx     Certification marquee
        └── Contact.jsx         Contact links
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

### 3.4 Hero 3D scene (`components/Hero3D.jsx`)
This is the only 3D component. Every object is a built-in Three.js primitive, so no model files are needed.

| Object | Primitive | Parameters | Material | Motion |
|--------|-----------|------------|----------|--------|
| Core | `icosahedronGeometry` | radius 1.1, detail 1 | `meshBasicMaterial`, wireframe, `theme.accent` | Continuous rotation on x (0.15 rad/s) and y (0.22 rad/s); wrapped in `Float` (speed 1.2, rotation 0.4, float 0.8) |
| Ring A | `torusGeometry` | radius 2, tube 0.012, 16 radial, 256 tubular | `meshBasicMaterial`, `theme.accent2`, opacity 0.85 | Spins on z at 0.2 rad/s; tilted on x by π/2.4 |
| Ring B | `torusGeometry` | radius 2.6, same tube | `meshBasicMaterial`, `theme.accent` | Spins on z at −0.12 rad/s; tilted on y by π/3 |
| Orbs | `octahedronGeometry` | radius 0.09, detail 0 | `meshBasicMaterial`, alternating accent and accent2 | Six fixed positions on an ellipse (r 2.7 on x and z, y amplitude 0.6). Static relative to the rig |
| Particles | drei `Sparkles` | count 150, scale 9, size 2, speed 0.3 | point sprites in `theme.accent` | Drifts continuously |
| Rig | `group` | none | none | Eases toward pointer position: y rotation up to ±0.35 rad, x rotation up to ±0.25 rad (lerp factor 0.05 per frame) |

- **Canvas:** `camera` at (0, 0, 6), FOV 45. `dpr` is `[1, 2]`, so high-DPI screens render at up to 2× but no higher. `gl` uses antialiasing and alpha, so the page background shows through.
- **Theming:** colors come from the `theme` prop. Switching theme re-renders the scene with the new colors but keeps the same geometry.
- **Models used:** none (procedural). See section 7 to add GLB models.

### 3.5 Method (`components/Method.jsx`)
- **Contents:** four numbered cards (01 Specify, 02 Build, 03 Verify, 04 Report) with one-sentence descriptions.
- **Data:** `method` in `data.js`.
- **Animations:** cards reveal in sequence (`transitionDelay` of 120 ms per card). On hover each card lifts 6 px and its border turns to `--accent`.
- **Layout:** four columns, two at 900 px and below, one at 560 px and below.

### 3.6 Projects (`components/Projects.jsx`)
- **Contents per card:** maturity badge, group label, name (large display font), summary, stack tags, "View on GitHub" link.
- **Data:** `projects` in `data.js`. Current entries: Omni (Languages & Compilers, in progress) and NexusAgent (AI & Agent Systems, in progress).
- **Animations:** reveal on scroll. Hover lifts the card 6 px, sets the accent border and a glow shadow, and shows a radial highlight behind the content.
- **Behaviour note:** the radial highlight reads `--mx` and `--my`, which are not set by default, so it sits at the top centre of each card. To follow the cursor, add a `pointermove` handler that sets those two CSS variables as percentages on the card element (optional).
- **Layout:** `auto-fit` grid, minimum 300 px per card.

### 3.7 Experience and education (`components/Experience.jsx`)
- **Contents:** a timeline with two roles (newest first): Puneri Pattern Pvt. Ltd. (17 Jun 2026 to present, marked live) and Chordz Technologies (Dec 2024 to Mar 2026). Then the B.E. Computer Science entry from PICT, 2018 to 2022, CGPA 8.73.
- **Data:** `experience` and `education` in `data.js`.
- **Animations:** timeline items reveal on scroll. The "live" dot pings (1.8 s loop, expanding ring).
- **3D:** none.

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

Edit this file only for text changes. Each export is consumed as follows:

| Export | Used by | Notes |
|--------|---------|-------|
| `profile` | Nav, Hero, Contact, Footer | `name`, `shortName` (nav wordmark), `role`, `location`, `tagline`, `intro`, `email`, `github`, `linkedin` |
| `method` | Method | Exactly four items |
| `projects` | Projects | `id`, `name`, `group`, `maturity`, `summary`, `stack`, `href` |
| `experience` | Experience | `role`, `org`, `place`, `period`, `current` (true shows the live pulse) |
| `education` | Experience | `degree`, `org`, `period`, `detail` |
| `certifications` | Credentials | Plain strings |
| `capabilities` | Capabilities | `group` and `items` |

### Content rules built into the data
- No invented metrics, titles, dates, or availability.
- Maturity labels: research, specification, prototype, in progress, alpha, candidate.
- The personal Earth–Aria story is excluded. The gaming handle (shocked_warrior) is not used. The canonical public name is Shreyash Satish Jagtap.
- Lead with engineering. Position as research-led software engineer and independent systems builder.

### Items to confirm before publishing
1. **NexusAgent summary.** The current line is a neutral placeholder: "An AI agent system project. A detailed write-up is pending." Replace it with a confirmed description and, if available, a link to its repository.
2. **Omni maturity.** Set to "in progress". Change it if the true status is research, specification, prototype, alpha, or candidate.
3. **Project links.** Both project links point to the GitHub profile. Replace them with repository URLs.
4. **Kilo.** Not yet on the page because no confirmed description exists. Add it to `projects` once confirmed.
5. **HackerRank and Rootcode.** URLs are unknown, so they are not included. Add them to `profile` and a Contact button if they exist.
6. **Capability items.** The lists in `capabilities` are drawn from the known stack (Django, Java, Rust, Claude API, MCP, Git). Remove anything that does not reflect current working knowledge.
7. **Experience detail.** Roles and dates come from the profile records. Add bullet achievements only from confirmed facts.

---

## 6. Local setup and commands

### 6.1 Requirements
- Node.js 20.19 or newer (22 recommended). Check with `node -v`.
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
| Blank 3D area | WebGL disabled or unavailable | Enable hardware acceleration or try another browser. The text still renders |
| `npm install` fails with a prefix error | A user-level `.npmrc` sets `prefix` | Remove the `prefix` line from the `.npmrc` in your home directory, or run `npm install` from a clean folder |
| Fonts look like system fonts | Space Grotesk and Inter are not loaded | Expected. Add the Google Fonts `<link>` in `index.html` if you want the display font (section 10) |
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
- Core detail: raise `icosahedronGeometry` detail from 1 to 2 for a denser wireframe (heavier on low-end devices).
- Ring count: add `<Ring>` entries with different radius and speed.
- Particle density: change `count` on `Sparkles` (150 is a comfortable default).
- Pointer strength: change `0.35` and `0.25` in `Rig`.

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

## 9. Deployment on Cloudflare (free tier)

Cloudflare Pages serves the static `dist/` output at no cost. The site has no database and no server code.

### 9.1 Steps
1. Push the repository to GitHub only when you are ready to deploy (the project has been kept local until then).
2. In the Cloudflare dashboard, go to Workers & Pages, then Create, then Pages, then Connect to Git.
3. Select the repository and set:
   - Framework preset: Vite (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: set the environment variable `NODE_VERSION` to `22`
4. Deploy. Cloudflare gives a `*.pages.dev` address.
5. Optional: add a custom domain later under the project's Custom domains tab. No custom domain exists today.

### 9.2 Alternative: direct upload
Run `npm run build`, then in Pages choose Direct Upload and drop the `dist` folder.

### 9.3 After deploying
- Test the production URL in Chrome, Firefox, and Safari, including a phone-size viewport.
- Confirm the theme switch persists after reload.
- Confirm the GitHub and LinkedIn links open in new tabs.

---

## 10. Fonts and assets

- Display and body fonts are named in `styles.css` (Space Grotesk, Inter) but not loaded. The page uses the system fallback until you add the fonts. To load them, add to the `<head>` of `index.html`:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Space+Grotesk:wght@500;600&display=swap" rel="stylesheet" />
  ```
- Favicon: `public/favicon.svg`. Replace it with your own mark, keeping the file name.
- Images: there are none. To add a photo or screenshot, place it in `public/` and reference it with a root-relative path.

---

## 11. Accessibility and performance

- **Semantics:** one `h1` (name), `h2` per section, `ol` for timelines and steps, `nav` for links, `aria-pressed` on theme buttons, `aria-expanded` on the mobile menu, `role="status"` on the loader.
- **Keyboard:** all controls are real buttons and links with visible focus rings.
- **Reduced motion:** CSS animations and transitions are suppressed. To also stop the 3D animation, pass `frameloop="demand"` to `Canvas` in `Hero3D.jsx`, or render a static fallback when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true.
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

- The 3D scene uses primitives; it is not a photorealistic model. Replace parts with GLB models using section 7.
- The project-card glow does not follow the cursor until the optional handler in section 3.6 is added.
- Fonts are not bundled, so the first render uses system fonts.
- The site has no CMS. All content changes require an edit to `data.js` and a rebuild.
- The build has one large chunk (Three.js, about 804 kB). It is loaded lazily, but a very slow connection will feel it on the first visit.
