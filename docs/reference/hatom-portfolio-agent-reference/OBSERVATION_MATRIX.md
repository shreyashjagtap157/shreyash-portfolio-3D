# Observation matrix for implementation planning

| Area | What is supported by sources | What must be measured/verified directly | Portfolio implementation guidance |
|---|---|---|---|
| Story structure | Five named stages: Conception, Birth, Booster, Sustainability, Cross-Chain (Scalability). | Exact scroll lengths and section boundaries. | Use chapters with explicit semantic content and a state map. |
| Hero subject | Egg, fetus, adult griffin, armor, planetary/connected-world motifs. | Exact meshes, topology, rigs, material nodes. | Create an original subject/metaphor; do not copy Hatom models. |
| Scroll | Stage progression and a zoom/orbit reveal are documented. | Exact easing, speed, snap/lock behavior. | Map normalized scroll progress to a chapter timeline. |
| Gesture | Egg can be rotated; long-press reveals alternate environmental designs; desktop/mobile variants. | Exact pointer thresholds, gesture priority, cancellation behavior. | Make interactions discoverable and keyboard/touch accessible. |
| Materials | Visuals show translucent glowing egg, bright inner core, metallic/armored creature, emissive environmental elements. | Physical shader/material implementation. | Tune PBR material parameters under an intentional HDR/environment-light setup. |
| Lighting | Strong violet/blue/pink environment and high-contrast luminous subjects visible in published stills. | Exact light types/intensities/exposure. | Build coherent key/rim/environment lighting; use bloom sparingly. |
| Environments | Twilight landscape, growing city, glowing planets, connected worlds. | Geometry/texture production details. | Reuse a coherent visual motif across original portfolio chapters. |
| Preloading | Studio says a custom progressive preloader was used. | Exact loader architecture and thresholds. | Stream by chapter priority; don't block first content on all scenes. |
| Sound | Synchronized sound cues; Ben Lukas Boysen credited. | Exact tracks, mixing, trigger map. | New work only; opt-in sound; no use of Hatom recordings. |
| Stack | Awwwards lists Vue/Nuxt, Sass/BEM, Three.js, Blender, GSAP, Lenis, Strapi, Howler, Vercel. | Exact deployed versions, modules, source-level implementation. | Do not blindly port this stack; inspect the portfolio's existing dependencies. |
| Performance | Studio identifies detailed 3D environment processing and mobile responsiveness as challenges. | Measured FPS, budgets, asset sizes, memory. | Set performance budgets and test real lower/mid-range mobile hardware. |
