# Scene specification: "Lattice" (v2.0)

Status: approved direction, implemented in v2.0. Not verified in a browser on the build machine.

## 1. Design decision record

| Question | Decision | Reason |
|---|---|---|
| Central metaphor | A faceted crystal seed that grows into a lattice of nodes and edges, one layer per chapter | Maps to engineering work: specification, structure, and verified connections between systems |
| Borrowed from reference | Principles only: low-key atmosphere, one strong focal object, reflective ground, emissive accents, five-phase story, chapter copy beside a clear visual | Listed as principles in the reference handoff |
| Deliberately different | No egg, griffin, planets, city, monolith, or any of Hatom's subject matter. Procedural geometry only, no third-party models, textures, or audio | Handoff requires an original identity and no copied assets |
| Assets | None. All geometry is generated in code | Zero asset download, zero licence risk |
| Post-processing | None. Glow comes from emissive materials and unlit node material. No bloom library | Avoids a new dependency; the handoff warns against indiscriminate bloom |
| Scroll | Normal browser scroll. Scroll progress selects the chapter; nothing hijacks the scroll | Handoff: preserve scrolling, touch, history, and accessibility |

## 2. Storyboard (six chapters, one per section)

| Chapter | Section in view | Stage label | Lattice state | Copy beside it |
|---|---|---|---|---|
| 0 | `#top` (hero) | Phase 01 · Seed | Crystal core and first 8 nodes | Name, role, headline |
| 1 | `#about` | Phase 02 · Principles | Nodes 9–16 and their edges appear | Bio, three principles |
| 2 | `#work` | Phase 03 · Projects | Nodes 17–24 appear | Project cards |
| 3 | `#experience` | Phase 04 · Path | Nodes 25–32 appear | Timeline |
| 4 | `#stack` | Phase 05 · Capabilities | Nodes 33–40 appear | Capability panels |
| 5 | `#contact` | Phase 06 · Contact | Nodes 41–48 appear; lattice fully formed | Contact links |

Each chapter adds exactly one layer of eight nodes. Edges only link a node to its two nearest earlier nodes, so the structure grows outward and never reorders.

## 3. Camera and motion state table

| Parameter | Value | Behaviour |
|---|---|---|
| Camera | position (0, 0, 7.5), FOV 40 | Fixed; no camera moves |
| Stage group position | x = +2.3, y = 0 on screens wider than 900 px; x = 0, y = −1.4 otherwise | Eases at 0.08 per frame |
| Yaw | 0.08 rad/s, continuous | Off under reduced motion |
| Roll | scroll progress × 0.15 rad, eased at 0.05 | Off under reduced motion (roll stays at 0) |
| Pointer tilt | up to ±0.4 rad yaw, ±0.25 rad pitch, eased at 0.05 | Off under reduced motion |
| Layer reveal | each layer eases to 1 or 0 at 0.05 per frame, following the active chapter | Still reveals under reduced motion (it is content-driven, not decorative); only the yaw, roll, tilt and spin are removed |
| Crystal | slow spin on x and y, 0.1 rad/s | Off under reduced motion |
| Dust | fixed points | Static |

## 4. Materials

| Object | Material | Settings |
|---|---|---|
| Crystal core | MeshPhysicalMaterial, flat shading | colour #0b0a1a, metalness 0.4, roughness 0.18, clearcoat 1, emissive = theme accent at 0.35 |
| Aura | MeshBasicMaterial, transparent, depthWrite off | theme accent, opacity 0.08, scale 1.5 |
| Nodes | MeshBasicMaterial (unlit), tone mapping off | alternating accent and accent2 per instance |
| Edges | LineBasicMaterial, transparent, depthWrite off | theme accent, opacity 0.6 × layer level |
| Ground | MeshStandardMaterial | colour = theme background, metalness 0.6, roughness 0.22 (reflects the environment map) |
| Dust | PointsMaterial | theme accent, size 0.02, opacity 0.5 |

## 5. Lighting and environment

- Environment: `RoomEnvironment` converted to a PMREM map, used for ground reflections and crystal specular. Generated in code.
- Ambient 0.15, directional key 1.2 from (3, 4, 5), point rim in theme accent 14 at (−3, −2, 3).
- Fog: linear, colour = theme background, near 6, far 18. Gives depth haze and hides the ground's far edge.
- Tone mapping: ACES Filmic, exposure 1.15.

## 6. Interaction

| Interaction | Behaviour | Keyboard / touch equivalent |
|---|---|---|
| Scroll | Selects chapter and shows the matching stage label | Same as normal scrolling |
| Pointer | Stage tilts toward the pointer | Not needed: no content depends on it |
| Stage label | Shows current phase, decorative, `aria-hidden` (headings carry the content) | n/a |
| Theme switch | Recolours fog, ground, crystal, nodes, and edges | Existing keyboard-operable buttons |

No drag, no zoom, no hijacked scroll. The canvas is `pointer-events: none`, so touch scrolling and text selection work everywhere.

## 7. Reduced motion, low power, and fallback

- Reduced motion: render loop `demand`; no yaw, roll, tilt, crystal spin. Layers still reveal with the chapter, so the visual story stays.
- Low power: DPR capped at 1.75. Node count (48) and edge count (about 96) are small. No shadows, no post-processing.
- WebGL unavailable or scene throws: `SceneBoundary` removes the canvas; all content remains readable on the page background.
- Slow network: the scene needs no downloads, so the first paint does not wait for it. The scene chunk is lazy-loaded.

## 7a. Asset budget and loading

| Item | Budget | Actual |
|---|---|---|
| External models | 0 | 0 |
| Textures | 0 | 0 |
| Scene chunk (lazy) | under 300 KB gzipped beyond three.js | to be measured on build |
| Fonts | Google Fonts, as before | unchanged |

## 8. Test plan and status

| # | Check | Status |
|---|---|---|
| 1 | `npm run audit` and `npm run build` pass | Done (every commit) |
| 2 | Dev or preview: hero renders; each section changes the stage label in order | Done: `npm run verify` (all six chapters) |
| 3 | Theme switch recolours fog, ground, crystal, nodes, edges | Partly: theme selection and persistence verified; recolour of the scene not inspected |
| 4 | Widths 360, 768, 1280, 1920: no overflow; layout sits right on wide, below text on narrow | Done for overflow (verify). Layout by calculation on wide screens; mobile hero checked by screenshot |
| 5 | Emulated reduced motion: no continuous motion | Done: `npm run verify` checks reduced motion |
| 6 | WebGL disabled: page content complete | Done: `npm run verify` checks the fallback |
| 7 | Frame time on a mid-range phone, recorded in docs/PERF.md | **Open**: needs a real device. Headless frame rate is not representative (about 0.5 fps for the scene) |

Method notes: see docs/VERIFICATION.md. Headless Chromium 131 from the npm package @sparticuz/chromium.

## 9. Limits

- No bloom or film grain: glow is approximated with emissive materials, so the result will be flatter than the reference stills.
- Not photoreal. This is a stylised procedural scene. It will not match Hatom's production art.
- Visual quality is unverified until the test plan is run.


---

## 10. Runtime and verification refinements (v2.1 engineering update)

- src/chapters.js is the single source of truth for section IDs and stage labels.
- src/scrollState.js keeps frame-critical scroll/pointer values mutable and notifies React subscribers only when the active chapter changes. StageIndicator consumes it via useSyncExternalStore, avoiding interval polling.
- ScrollProgress remeasures chapter offsets after resize and font readiness, publishes pointer coordinates, and updates chapter state through the shared store.
- The scene observes prefers-reduced-motion at runtime. Demand rendering is invalidated on scroll/resize; the lattice requests follow-up frames until chapter reveal interpolation settles. Continuous yaw, pointer tilt, roll, and crystal spin stop while reduced motion is active.
- Stage placement is responsive: wide, medium, and narrow viewport profiles have separate offsets and scale. Reduced-motion mode applies those positions without interpolation.
- PMREM/environment resources, room-scene geometries/materials, dust geometry, lattice geometries and edge materials are disposed during teardown.
- The first node anchors to the crystal core; the completed graph has 94 line segments.

### Automated verification

- npm test: chapter registry, unique IDs, progress-only updates, subscriber notification/unsubscription, and pointer-state tests.
- npm run audit: public-content/privacy guard, also invoked by the build's prebuild hook.
- npm run build: Vite production build.
- npm run verify: Playwright Chromium preview checks theme persistence, skip link, six chapter labels, four viewport widths, overflow, mobile navigation, reduced-motion chapter progression, WebGL fallback and axe-core audits on mobile and desktop.
- .github/workflows/ci.yml: runs install, audit, unit tests, build, browser verification, and uploads screenshot evidence. It contains no deployment step.

Automated checks do not replace visual review or real-device frame-time, memory, and thermal measurements.


---

## 11. Lattice v2.2 — chapter tracking, content focus and toolchain security

- Chapter section offsets are recalculated on each animation-frame-coalesced scroll update, rather than cached once during initial mount. A ResizeObserver on main schedules a refresh when the document's overall layout changes.
- The active section calculation is a pure `resolveActiveChapter(probeY, sectionOffsets)` helper with boundary tests.
- The stage moves farther right and scales down after the hero; the lattice nodes, edges, crystal emission and aura become less prominent over text-heavy sections.
- Project cards and capability panels use a mostly opaque theme-background surface with backdrop blur, so the WebGL scene cannot compromise text contrast.
- Browser verification disables smooth scrolling only inside its test page, asserts all six chapter labels, checks four widths, captures a small representative screenshot set, tests WebGL fallback, reduced motion and axe-core.
- The build toolchain is upgraded to Vite 8.4.2 and `@vitejs/plugin-react` 6.3.1. The unused `@react-three/drei` dependency is removed; application code imports no Drei APIs. CI must report zero npm audit findings before release.
- Vite 8 uses Rolldown for bundling and dependency optimization; verify build output and runtime behavior rather than assuming byte-for-byte output parity with Vite 5.

The visual scene remains procedural and lazy-loaded. Real-device frame-time, GPU memory, thermal and network-transfer measurements remain outstanding.


---

## 12. Hero hierarchy and loader lifecycle (v2.2.1)

- At wide desktop widths (1200 px and above), hero copy occupies a left-aligned text column while the procedural crystal/lattice remains on the right. The hero scroll cue moves to the lower-right.
- At tablet and mobile widths, the copy remains centered and the 3D stage is lowered and reduced so it does not compete with the text.
- Project and capability panels retain a mostly opaque themed background with backdrop blur.
- The loader's completion timer is cancelled during effect cleanup, including React StrictMode cleanup/unmount paths.
- Playwright waits for the loader element to detach after both initial load and the theme-persistence reload before taking visual evidence. This prevents the progress overlay from contaminating screenshots.


---

## 13. Hero responsive composition refinement (v2.2.2)

- Wide desktop (1200 px and above): the stage shifts farther right and scales slightly smaller; the left copy column is limited to 600 px and the hero name uses a lower maximum size to preserve a visible gap between title and crystal.
- Tablet (768–1199 px): the hero copy remains centered; the stage is lowered below the text and scaled to 0.30.
- Mobile (below 768 px): the stage is lowered further and scaled to 0.22 so the crystal no longer sits behind the CTA buttons. The scene remains present as a secondary visual, not a foreground control.
- CI screenshot captures include 360 px, 768 px and 1280 px representative widths.

The responsive layout is checked by document-width assertions and visual screenshot review. Real-device visual acceptance remains required.


---

## 14. Mobile hero action spacing (v2.2.3)

- On screens up to 600 px, hero CTA controls use compact typography, narrower horizontal padding and a 6 px gap, keeping all three actions on one row at 360 px.
- At 380 px and below, the button padding and font size reduce slightly more.
- The 3D stage on mobile is shifted further down and scaled to 0.20 so the crystal clears the CTA row and hero scroll cue.
- Browser verification asserts that all three hero CTA buttons share a single row at 360 px.

The layout remains responsive and keyboard-operable; no actions were removed or hidden.


---

## 15. Mobile scroll-cue clearance (v2.2.4)

- The mobile stage is shifted slightly upward while remaining below the single-row hero CTA group. This creates a visible separation between the lower lattice nodes and the "India · Scroll" cue.
- The 0.20 stage scale and compact mobile CTA sizing remain unchanged.


---

## 16. Tablet scroll-cue clearance (v2.2.5)

- The 768–1199 px hero profile moves the lattice upward and slightly reduces its scale (0.26). This preserves the secondary 3D focal point while separating its lower nodes from the fixed hero scroll cue.
- The 360 px profile remains at scale 0.20 and its existing position; the 1200 px+ desktop left-copy/right-scene composition remains unchanged.
- Acceptance: inspect the 768 px screenshot alongside the existing 360 px and 1280 px screenshots; all three hero actions remain visible and accessible.
