# Portfolio Gap Report

Inventory of `shreyash-portfolio` against the reference build and the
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
| Projects `#work` | exists | six featured + eight archive; maturity labels and Limits lines present; **missing** tilt-on-hover |
| Experience `#experience` | exists | two confirmed roles + education; live pulse on current role present |
| Capabilities `#stack` | exists | four groups, no proficiency ratings; **missing** spotlight hover panels |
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
| Drag-to-orbit with damping | partial — pointer parallax with damping exists in `Rig`; scroll-driven 3D response missing | **missing** scroll-driven response |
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
| Magnetic CTAs | **missing** | not implemented |
| Scramble text on headings | **missing** | not implemented |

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
| Web app manifest | **missing** | no `site.webmanifest` |

## SEO and metadata

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Title | exists | present |
| Description | exists | present |
| Open Graph | **missing** | `og:title`, `og:description`, `og:type`, `og:url`, `og:image` |
| Twitter card | **missing** | `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` |
| Canonical URL | **missing** | no `<link rel="canonical">` |
| JSON-LD person schema | **missing** | no `Person` structured data |
| Robots | **missing** | no `robots` meta tag |
| Sitemap | **missing** | no `sitemap.xml` |

## Accessibility

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Landmarks | exists — `header`, `nav`, `main`, `section`, `footer` | present |
| Headings | exists — one `h1`, `h2` per section | present |
| Focus | exists — `:focus-visible` ring | present |
| Contrast | partial — tokens claimed WCAG AA but not measured | unverified |
| Alt text | partial — favicon + decorative SVG use `aria-hidden` | no images needing alt |
| Skip link | **missing** | no skip-to-content link |
| Reduced motion | exists | present |
| Loader role | exists — `role="status" aria-live="polite"` | present |

## Responsiveness

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Mobile nav | exists — collapses at 860 px, `aria-expanded`; theme switcher hidden | present |
| Breakpoints | exists — 560/600/760/860/900/1000 px | present |
| Touch targets | exists — buttons/links adequate size | present |
| Layout overflow | unverified | must check at 360/768/1280/1920 |

## Code health

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| Deprecated APIs | good — no `THREE.Geometry`/`THREE.Clock` | present |
| Unused code | unverified | e.g. unused imports to check |
| Lint | **missing** — no ESLint configured | `npm run lint` absent |
| Console errors | unverified | must check in preview |
| Bundle size | exists — Three.js lazy chunk ~806 kB | lazy-loaded, acceptable |

## Tooling and docs

| Area | Exists | Missing / Wrong |
|------|--------|-----------------|
| README | exists — setup + scripts + Node version | present |
| Scripts | exists — dev/audit/build/preview; `prebuild` runs audit | `audit` script path bug on Windows fixed (commit c0830cb) |
| Node version | `.nvmrc` = 22 | runtime Node is 26.4.0 (discrepancy to note) |
| Deploy config | **missing** — Cloudflare steps only in docs | no CI/deploy workflow file |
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

## Summary for approval

The repo is a solid v1.2 foundation: build passes, audit passes, most reference-build sections exist. The main gaps to close are:

1. **Bug already fixed:** `scripts/audit-content.mjs` crashed on Windows (`ENOENT`), breaking `npm run audit` and `prebuild`. Fixed and committed.
2. **SEO/metadata:** add Open Graph, Twitter card, canonical URL, JSON-LD Person schema, robots meta, sitemap.
3. **Accessibility:** add a skip-to-content link; verify contrast.
4. **Interactions:** magnetic CTAs, tilt-on-hover project cards, spotlight hover panels for capabilities, scroll-driven 3D response, scramble text on headings, active nav link.
5. **Assets:** web app manifest (+OG/social image if desired).
6. **Verification:** headless-browser checks at 360/768/1280/1920, axe Lighthouse audits, screenshots.

Please review this gap report and confirm which items to implement before I proceed to Step 2.