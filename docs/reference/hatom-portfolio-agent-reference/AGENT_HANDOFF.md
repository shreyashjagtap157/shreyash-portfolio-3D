# Agent handoff: study Hatom's 3D website language, then adapt it to the portfolio

## Objective

Use the Hatom experience as a visual and interaction reference for a distinct, original 3D portfolio. Reproduce the *quality principles*—cinematic atmosphere, high-quality materials, scroll choreography, environmental transformation, controlled lighting, progressive loading, and meaningful interaction—without copying Hatom's griffin, egg, logos, page composition, copy, proprietary models, textures, animation curves, sound recordings, or source code.

This is a reference study only. Do not modify or push the user's repository unless the user explicitly authorizes repository work.

## Required study

- Inspect all five stages in `VISUAL_AND_MOTION_STUDY.md`.
- Open the official site and studio case study links in `SOURCES_AND_ATTRIBUTION.md`.
- Review `reference-gallery.html`; it loads published stills/GIFs from their source hosts when online.
- Distinguish the documented interaction from implementation proposals. Do not present guesses about Hatom's internal shader graph, geometry, exact timing, camera coordinates, or code as verified facts.

## Design translation principles

1. **Keep the user's portfolio identity primary.** Hatom is an inspiration for cinematic 3D storytelling, not a template to reskin.
2. **Create an original central metaphor.** Choose a visual object/system tied to the portfolio owner's engineering identity and project story; do not recreate an egg, griffin, or Hatom's visual symbols.
3. **Use the 3D scene as an editorial layer.** The scene should support the message, not obscure the professional profile, projects, experience, credentials, and contact paths.
4. **Make the scroll story legible.** Each chapter should have one clear point, a visible stage indicator, concise text, and a meaningful transition.
5. **Support keyboard, pointer, touch, reduced-motion, and low-power paths.** A cinematic effect must not make the portfolio unusable.
6. **Load progressively.** Avoid downloading every high-resolution model and texture before the first meaningful paint. Load the opening scene first, then stage assets as the visitor approaches them.
7. **Treat audio as optional.** Start muted. Require an intentional user gesture to enable sound. Provide a visible control and never make content depend on audio.
8. **Provide a non-WebGL fallback.** Visitors must still be able to read all portfolio content when WebGL is unavailable or disabled.

## Suggested technical approach (proposal, not Hatom's verified stack)

Use the project's existing framework and rendering stack where possible. For a Three.js / React Three Fiber implementation:

- Scene graph: small number of reusable scene groups with explicit lifecycle/disposal.
- Materials: physically based materials with carefully controlled roughness/metalness; use transmission or a restrained custom shader only where it adds clear value.
- Lighting: a low-key environment, one strong key/rim source, localized emissive accents, and reflection control. Avoid indiscriminate bloom.
- Atmosphere: layered background planes/meshes, depth haze, sparse particles, and a restrained floor/reflection treatment.
- Motion: a timeline/state machine driven by normalized scroll progress; interpolate camera, object transforms, light intensity, material parameters, and chapter copy together.
- Scroll: preserve normal browser scrolling and provide deterministic progress mapping. Do not hijack scroll in a way that breaks accessibility, browser history, touch, or reduced-motion preferences.
- Asset formats: optimize GLB/GLTF, KTX2/Basis textures, compressed geometry where applicable, and lazy-load later chapters.
- Performance: dynamic resolution or quality tiers, capped device pixel ratio, instancing for repeated particles, frustum culling, and disposal of assets not needed by active/nearby chapters.
- Observability: measure loading time, frame time, long tasks, failed asset loads, and WebGL context loss on real devices.

Do not install new dependencies until checking the repository's existing package manifest and lockfile. Do not assume that Hatom's public stack is the correct stack for the portfolio.

## Suggested chapter mapping (must be personalized)

| Hatom reference stage | Narrative function | Portfolio translation prompt |
|---|---|---|
| Conception | Introduce the core idea and reveal a developing object | What is the portfolio owner's central engineering philosophy? |
| Birth | A decisive transformation creates the mature form | What moment best represents the transition from learning to building? |
| Booster | The mature subject gains capabilities/armor while a city develops | Which capabilities, tools, and shipped systems should become visible? |
| Sustainability | Multiple connected planets | How do separate projects, disciplines, and systems relate? |
| Cross-Chain / Scalability | The system expands across worlds | What future-facing vision ties the portfolio's work together? |

These are translation prompts, not content decisions. The agent must preserve the author's actual identity, project facts, chronology, and claims.

## Acceptance criteria

- The 3D scene has an original visual identity and does not replicate Hatom's protected subject matter.
- First-screen content communicates the portfolio owner's identity and value without waiting for the full 3D load.
- Each scroll chapter has a clear transition and readable, accessible accompanying content.
- Pointer/touch interactions are discoverable and have keyboard-equivalent behavior where applicable.
- Reduced-motion mode removes camera jolts, fast transitions, and unnecessary parallax while retaining content.
- WebGL failure, slow network, and low-memory devices fall back to a complete readable page.
- Initial scene loads independently of later chapters; later scene assets are progressively loaded and released where safe.
- No autoplay audio; audio opt-in and mute state are explicit.
- Responsive behavior is tested on desktop, mobile portrait, and mobile landscape.
- Tests/build/lint/performance checks are run using the repository's actual scripts; report evidence and limitations.

## Deliverables from the agent

1. A source-grounded design decision record: what is borrowed as a principle, what is deliberately different, and why.
2. A scene/chapter storyboard and camera/motion state table.
3. Material, lighting, post-processing, and interaction specifications.
4. An asset budget and progressive-loading plan.
5. A responsive/accessibility/performance test report.
6. Only after explicit authorization: implementation changes in the portfolio repository.
