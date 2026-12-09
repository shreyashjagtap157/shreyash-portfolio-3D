# Portfolio Gap Report

> **Current status (9 December 2026, Lattice v2.2.5 engineering update):** The active scene is a procedural crystal and 48-node lattice. It has six chapters, live section-offset recalculation, shared chapter-state notifications, runtime reduced-motion support, demand-render invalidation, responsive scene placement, content-focused visual dimming, deterministic boundary tests, and a browser verification workflow. The tables that follow are historical v1.2/v1.4 inventory and are not a description of the active scene.

## Current-state assessment

| Area | Current implementation | Remaining work |
|---|---|---|
| 3D subject | Procedural crystal, 48 nodes, 94 line segments, no downloaded models or textures | Visual review of new content panels and physical-device performance measurements |
| Chapters | Six stages from Seed through Contact, defined in src/chapters.js | Review chapter selection in a live browser |
| Scroll/rendering | Frame-coalesced live section measurements; tested chapter resolver; chapter subscribers; resize observer; scroll/resize invalidates demand rendering | Check behavior under rapid scroll and section resize |
| Reduced motion | Runtime media-query listener, demand frames, no continuous yaw/tilt/spin, content reveal settles on requested frames | Verify preference changes in supported browsers |
| Responsive placement | Desktop left-copy/right-scene; tablet stage raised and scaled to 0.26; mobile stage scaled to 0.20 with all three CTAs on one row | Re-review final screenshots at 360, 768 and 1280 px |
| Asset lifecycle | PMREM, room geometry/materials, lattice geometries/materials and dust geometry are disposed on unmount | Confirm no WebGL memory growth after theme changes/remounts |
| Automated checks | npm test, content audit, Vite 8 build, npm audit gate, Playwright, axe-core, responsive screenshots and GitHub Actions | Physical-device GPU/thermal testing remains open |
| Deployment | Separate shreyash-portfolio-3d Worker target documented | Not deployed; wait for passing CI and visual acceptance |

## Historical inventory retained below

Inventory of `shreyash-portfolio-3d` against the reference build and the
content/design requirements. Status key: `exists` (present), `missing`
(absent), `wrong` (present but incorrect/broken), `partial` (present but
incomplete vs. the reference).

Content source of truth: `src/data.js`, checked against the Master
Portfolio Context Dossier confirmed facts and open items. No content has
been invented; anything unconfirmed is marked "to confirm" here.

## Sections, components, and navigation

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Loader | exists — five phases, 0–100 counter, progress bar, fade-out | phase labels/pacing match reference |
| Navigation fixed header | exists | **missing** active-nav-link state (no visual marker for the section in view) |
| Hero `#top` | exists | partial — magnetic CTAs missing; scramble text on headings missing |
| Ticker | exists | loops focus areas; stops under reduced motion |
| About `#about` | exists | three principle cards present |
| Method | exists | Specify/Build/Verify/Report cards with output line per stage present |
| Projects `#work` | exists | six featured + eight archive; maturity labels and Limits lines present; tilt-on-hover added |
| Experience `#experience` | exists | two confirmed roles + education; live pulse on current role present |
| Capabilities `#stack` | exists | four groups, no proficiency ratings; spotlight hover panels added |
| Certifications | exists | marquee of four Anthropic Academy courses |
| Contact `#contact` | exists | email, GitHub, LinkedIn; no form |
| Footer | exists | copyright year + credit line |
| Site shell (App.jsx) | exists | section order correct |

## 3D scene and its quality

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Noise-displaced core | exists — IcosahedronGeometry + simplex-noise ShaderMaterial | detail 48 may be heavy on weak devices |
| Fresnel halo | exists — BackSide additive sphere with Fresnel glow | present |
| Three metal rings | exists — TorusGeometry ×3, metalness PBR, emissive themed | present |
| Instanced particles | exists — InstancedMesh ×520, orbiting shells | present |
| Studio env map | exists — `RoomEnvironment` → PMREM env | present, generated in code |
| ACES tone mapping | exists — `ACESFilmicToneMapping`, exposure 1.15 | present |
| Drag-to-orbit with damping | present — pointer parallax with damping; scroll-driven response added (scroll eases rig rotation) | present |
| Error boundary `SceneBoundary` | exists — hides scene if WebGL fails, text stays | present |
| `THREE.Clock` | absent | good — not used (removed API avoided) |
| `THREE.Geometry` | absent | good — removed API avoided |

## Interactions

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Scroll | exists — scroll progress bar, reveal observer, nav solidify | scroll-driven 3D response missing |
| Pointer | exists — pointer parallax on rig, cursor-following card glow via `trackPointer` | present |
| Hover | exists — card lift + border, method card lift, capability panel lift | **missing** tilt on hover for project cards; **missing** spotlight hover panels for capabilities |
| Reveal | exists — IntersectionObserver `.in` on `.reveal` | present |
| Theme switching | exists — four themes, localStorage, safe fallback | persists after reload |
| Keyboard | exists — real buttons/links, visible `:focus-visible` ring | every link/button focusable |
| Reduced motion | exists — animations disabled, `frameloop=demand` | present |
| Touch | exists — native cursor kept (fine-pointer-only custom cursor) | present |
| Magnetic CTAs | exists | `Magnetic.jsx` pulls fine-pointer buttons toward cursor |
| Scramble text on headings | exists | `ScrambleText.jsx` on section titles (respects reduced motion) |
| Active nav link | exists | section in view highlighted via IntersectionObserver; underline fill |

## Content

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Text/hero | exists — name, role, headline, tagline | present, matches dossier |
| Projects | exists — 14 declared, 6 featured + 8 archive; maturity + limits | contribution text for forks/team work left out until confirmed (dossier rule) |
| Experience | exists — Chordz (Dec 2024–Mar 2026), Puneri Pattern (Jul 2026–Present) | **open**: Chordz title/responsibilities to confirm; Puneri Pattern current-status to confirm; earlier trainee role to add only with employer+dates |
| Education | exists — B.E. CS PICT 2018–2022 CGPA 8.73; CDAC PG-DAC completed 2024 | degree wording to confirm against résumé |
| Certifications | exists — 4 Anthropic Academy courses | confirm documentation for these four (dossier) |
| Contact | exists — email, GitHub, LinkedIn | present |
| Footer | exists — copyright + credit | present |
| Localisation | **missing** — English only | EN/DE/FR/HI/MR not implemented; any translated strings must go to `docs/TRANSLATION_REVIEW.md` |

## Assets

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Favicon | exists — `public/favicon.svg` | present |
| Fonts | exists — Inter + Space Grotesk from Google Fonts | present (only runtime external dep) |
| Images | absent — none used | none required by design |
| Models | absent — scene is procedural | none required |
| OG/social image | **missing** | no social-preview image |
| Web app manifest | exists | `public/manifest.json` is the app manifest |

## SEO and metadata

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Title | exists | present |
| Description | exists | present |
| Open Graph | partial | `og:title`, `og:description`, `og:type`, `og:url`; no `og:image` until a real social preview asset is created |
| Twitter card | partial | `summary` card, title and description; no `twitter:image` until a real social preview asset is created |
| Canonical URL | exists | `<link rel="canonical">` to portfolio URL |
| JSON-LD person schema | exists | `Person` structured data in `index.html` |
| Robots | exists | `<meta name="robots" content="index, follow">` |
| Sitemap | missing | no `sitemap.xml` |

## Accessibility

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Landmarks | exists — `header`, `nav`, `main`, `section`, `footer` | present |
| Headings | exists — one `h1`, `h2` per section | present |
| Focus | exists — `:focus-visible` ring | every link/button focusable; verified |
| Contrast | partial — tokens claimed WCAG AA but not measured | unverified |
| Alt text | partial — favicon + decorative SVG use `aria-hidden` | no images needing alt |
| Skip link | exists | visible on first Tab; href `#main` |
| Reduced motion | exists | present |
| Loader role | exists — `role="status" aria-live="polite"` | present |

## Responsiveness

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Mobile nav | exists — collapses at 860 px, `aria-expanded`; theme switcher hidden | present |
| Breakpoints | exists — 560/600/760/860/900/1000 px | present |
| Touch targets | exists — buttons/links adequate size | present |
| Layout overflow | verified | no overflow at 360/768/1280/1920 |

## Code health

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Deprecated APIs | good — no `THREE.Geometry`/`THREE.Clock` | present |
| Unused code | unverified | e.g. unused imports to check |
| Lint | **missing** — no ESLint configured | `npm run lint` absent |
| Console errors | verified | 0 errors/warnings in headless preview |
| Bundle size | exists — Three.js lazy chunk ~806 kB | lazy-loaded, acceptable |

## Tooling and docs

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| README | exists — setup + scripts + Node version | present |
| Scripts | exists — dev/audit/build/preview; `prebuild` runs audit | `audit` script path bug on Windows fixed (commit c0830cb) |
| Node version | `.nvmrc` = 22 | current inspection runtime is Node 22.16.0; re-check the target machine before building |
| Deploy config | no `cloudflare.config.ts` by design | deploy prebuilt `dist/` with `cf deploy ./dist`; Worker name is taken from `package.json`; no CI deploy workflow is configured |
| Audit script | exists — `scripts/audit-content.mjs` | passes on current source; runs via `prebuild` |

## Open items (do not guess — await user input)

- Degree wording and CGPA confirmation (B.E. Computer Science, PICT, 2018–2022, CGPA 8.73 currently shown)
- Chordz Technologies exact title and responsibilities
- Puneri Pattern title and whether still current
- Earlier Software Development Trainee role: add only with employer + dates
- Contribution lines for forks/team projects (Kilo Code fork, UEP, ACTSConnect, Decentralized IoT Network, others)
- Public location: currently "India"; change to "Pune" only if confirmed
- HackerRank and Rootcode profile URLs
- Whether the four Anthropic Academy courses need documents
- Any localisation (EN/DE/FR/HI/MR) strings → `docs/TRANSLATION_REVIEW.md`

---

## Status after implementation (closed vs. open)

Project identity: `shreyash-portfolio-3d`, deployed separately from the existing `shreyash-portfolio` 2D Worker. The target URL is `https://shreyash-portfolio-3d.ssjagtap2016.workers.dev/`; it is not live until the first deployment is completed.

### Closed (implemented & verified)
- Bug fixed: `scripts/audit-content.mjs` Windows `ENOENT` crash → audit/prebuild now work. (commit `c0830cb`)
- SEO/metadata: Open Graph, Twitter Card, canonical URL, JSON-LD Person schema, `robots` meta added to `index.html`.
- Accessibility: skip-to-content link added; verified focused on first Tab; `:focus-visible` ring present.
- Interactions: magnetic CTAs (`Magnetic.jsx`), tilt-on-hover project cards, scroll-driven 3D response (scroll eases rig rotation), scramble-text headings (`ScrambleText.jsx`), active nav-link indicator, capability spotlight hover panels.
- Assets: `public/manifest.json` web app manifest added.
- Correctness: fixed pre-existing `profile is not defined` ReferenceError in `About.jsx` (missing import).
- Verification: headless Chromium checks at 360/768/1280/1920 (screenshots in `docs/screenshots/`), 0 console errors/warnings, no layout overflow, theme persists after reload, skip link focuses, axe-core WCAG audit → 0 violations (0 critical, 0 serious). `npm run audit` and `npm run build` pass cleanly.

### Remaining open
- Sitemap (`sitemap.xml`) — not added (optional; static host may generate it).
- OG/social image — no social preview asset is configured yet; create and verify a real image before adding `og:image` / `twitter:image`.
- Lighthouse — not installed in this environment; scores not recorded (task says "if available").
- Contrast — not instrumentally measured (tokens claim WCAG AA but unverified by tool).
- Localisation (EN/DE/FR/HI/MR) — English only; any translated strings must go to `docs/TRANSLATION_REVIEW.md`.

Please review this gap report and confirm which items to implement before I proceed to Step 2.


---

## Current verification handoff — 9 December 2026 (v2.2.5)

- Latest tablet-verified source commit: `f822ac4899544ad3157529fc45ee25f007c4175a`. The validated Vite 8 lockfile was then committed separately by CI as `8cc5d759bf99ec8f7a61f9763e9feff92ebc66e3`.
- CI run `48299680382`: success. npm audit: zero vulnerabilities. Content audit: 25 files, no prohibited content. Browser verification: six chapter labels, theme persistence, no document horizontal overflow at 360/768/1280/1920, one-row mobile CTAs at 360 px, WebGL initialized at all four widths, reduced-motion flow, mobile navigation, WebGL fallback, zero axe violations (mobile + desktop), zero browser console warnings/errors.
- Evidence artifact: `portfolio-browser-evidence` attached to the run and retained by GitHub Actions until 23 December 2026.
- Screenshots were visually inspected. Desktop hero composition and mobile CTA separation are accepted. At 768 px, the scene still approached the bottom scroll cue; v2.2.5 raises/reduces the tablet scene and must be reviewed in the next CI artifact.
- Dependency graph: Vite 8.4.2 and @vitejs/plugin-react 6.3.1 are reflected in both package.json and the committed package-lock.json. The unused Drei dependency is absent. Local npm ci is now the intended reproducible install path.
- Not deployed. Cloudflare Worker configuration/secrets and first production deployment remain separate release gates.
- Not measured: physical phone/browser performance, GPU memory, sustained frame times, thermal behavior, and network transfer on constrained connections.


- Strict-lockfile follow-up: CI was changed to use the tracked lockfile directly. The next Actions run must confirm `npm ci` without a preceding lockfile-generation step.


- Strict-lockfile CI run `48301584558` confirmed the tracked dependency graph installs/builds cleanly but exposed an intermittent 5-second browser wait at the Experience chapter transition. The verifier now waits up to 8 seconds and records scroll position, active stage label and section geometry on failure; this is test diagnostics/timing hardening, not a production behavior change.
