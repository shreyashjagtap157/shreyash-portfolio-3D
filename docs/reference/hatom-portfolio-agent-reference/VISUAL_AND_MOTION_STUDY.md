# Hatom visual and motion study

## 1. Project intent and visual thesis

**Studio-documented:** Immersive Garden describes Hatom as an immersive platform using symbolic storytelling through a griffin's evolution to communicate the expansion of Hatom's ecosystem. The studio credits strategy/concept, UX/UI, art direction, motion design/3D, development, and sound design. The project narrative begins with an egg hatching into a griffin and expands into connected planets representing protocol/ecosystem growth.

The experience uses a mythic creature and a sequence of environments to turn a technical/financial product into a visual journey. Its value as a portfolio reference is the coordinated relationship between 3D subject, environment, chapter narrative, camera movement, input, and sound—not the particular griffin or crypto subject matter.

## 2. Five-stage narrative sequence

The Awwwards case study documents the five stages as follows. The technical names and their described actions are preserved here; don't silently rename them as if those labels came from a different source.

### Stage 01 — Conception

**Studio-documented behavior:** The visitor enters a universe centered on a glowing egg. Scrolling causes a zoom-in that reveals a trace of the atom's orbit, ending in a token. Visitors can rotate around the egg and glimpse a developing griffin fetus.

**Visual reading:**
- A solitary luminous focal object against a broad, dark landscape.
- The focal object's translucent shell allows an intense internal core to show through.
- A horizon and distant silhouettes provide scale without competing with the object.
- Small high-energy environmental details (crystals/particles) punctuate the foreground.

**Material/light study (visual inference, not verified implementation):**
- Shell reads as glass/crystal with a cool blue-violet tint, soft internal scattering, layered reflections, and fine surface irregularities.
- Core reads as emissive and volumetric; keep the center brighter than the rim, with warm inner highlights against cool outer reflections.
- Use a dark environment to preserve contrast. A few localized emissive environmental elements echo the egg's hue.

### Stage 02 — Birth

**Studio-documented behavior:** Cracks appear in the egg; fragments shed; bright light emanates from within; the griffin emerges; shell fragments dissolve into the surrounding background and become part of the universe.

**Visual reading:**
- The transition is a state change, not simply a fade between unrelated scenes.
- The egg's break-up becomes an environment-building event.
- Light is the visual bridge from contained energy to expanded space.

**Motion breakdown (proposed interpretation):**
1. Build a subtle internal pulse and local stress/glow near fracture lines.
2. Reveal cracks in a controlled sequence rather than all at once.
3. Separate shell pieces with varied velocities, rotation, and depth; avoid identical radial motion.
4. Let the core briefly dominate exposure, then recover the scene's contrast.
5. Reuse the fragments as particles, stars, or environmental geometry so the transition feels continuous.
6. Introduce the creature silhouette before revealing all surface detail.

### Stage 03 — Booster

**Studio-documented behavior:** The adult griffin dons armor powered by the HTM token. A city grows in the background as a second token interacts with the environment. Awwwards' case study calls this stage “Booster.”

**Visual reading:**
- The subject becomes more mature and capable.
- A city-scale environment communicates growth and infrastructure.
- Armor is used as a visual metaphor for capabilities/power rather than merely decoration.

**Motion/material study (proposed interpretation):**
- Armor pieces can assemble from orbiting components, with restrained magnetic alignment and short impact accents.
- Metallic surfaces should read through shape, roughness variation, edge highlights, and reflections—not just a high metalness slider.
- Keep the creature's silhouette readable against the city; avoid putting bright architecture directly behind the head/limbs.

### Stage 04 — Sustainability

**Studio-documented behavior:** The scene transitions to multiple glowing planets, symbolizing interconnectedness.

**Visual reading:**
- Scale expands from a single protagonist to a system of bodies.
- Repeated spheres provide a clear geometric motif, while variation in scale, color, distance, and orbit prevents monotony.
- The scene should feel spatial and deep, not like flat icons floating in a row.

**Motion study (proposed interpretation):**
- Move the camera along a deliberate arc or dolly path through planetary layers.
- Use slow independent orbital motion and parallax at different depths.
- Keep motion amplitude low enough to retain text legibility.
- Use emissive rims, atmospheric scattering and subtle surface detail to separate planets from the background.

### Stage 05 — Cross-Chain (Scalability)

**Studio-documented behavior:** The experience culminates in the Cross-Chain (Scalability) phase, in which the Hatom ecosystem extends across different worlds.

**Visual reading:**
- The visual system reaches its widest scale.
- Distinct worlds become part of one connected environment.
- The conclusion should resolve the journey and guide the visitor back to clear content/navigation.

**Motion study (proposed interpretation):**
- Use several readable environment landmarks joined by luminous paths/portals.
- Show continuity between worlds through shared light/color motifs.
- End with a stable camera composition and a clear next action rather than leaving the visitor in perpetual motion.

## 3. Documented interaction model

- **Scroll-driven storytelling:** the five stages are traversed as a narrative journey.
- **Object exploration:** users can rotate around the egg in Conception.
- **Long-press interaction:** users can reveal alternate environmental designs at each stage. The studio says this behavior was refined for desktop and mobile.
- **Sound:** sound cues are synchronized with scenes; the studio credits sound designer Ben Lukas Boysen.
- **Voiceover-driven discovery:** the studio project page describes voiceover-driven discovery, alongside sound design and navigation.

**Not verified:** exact gesture thresholds, exact animation durations, easing curves, shader equations, camera coordinates, asset polygon counts, audio file formats, and the site's internal component architecture.

## 4. Color, lighting, and atmosphere

The published visuals are dominated by deep violet/indigo environments, blue-white emissive subjects, pink/magenta atmospheric accents, and occasional warm yellow/green interaction accents. Awwwards' reference page lists Hatom's primary inspiration colors as `#f76cfe` and `#c1ff12`.

Suggested palette sampling targets (approximate visual direction, not official brand tokens):

- Background: near-black plum / blue-violet.
- Horizon: muted mauve into dusky pink.
- Main emissive: icy blue-white with violet fringes.
- Environmental emissive: saturated purple/magenta.
- Interaction accent: high-visibility electric lime.
- Warm core accent: restrained amber/gold.

Lighting principles:
- Maintain a deep exposure floor; let only the hero subject and selected environmental elements reach high luminance.
- Use a distinct rim/key source to outline the focal object against the background.
- Use environmental reflections to ground translucent/metallic objects.
- Bloom should emphasize bright emissive details, not wash out all edges and text.
- Add atmospheric haze sparingly to separate foreground, subject, and background.

## 5. Camera and compositional language

**Published visual reading:** the egg and later griffin are staged as large focal subjects within wide environmental scenes. Text and CTAs occupy a stable editorial region rather than floating randomly over the 3D object. The background horizon and distant architecture provide scale.

Suggested implementation controls:
- Store a camera pose per chapter (position, target, field of view) and interpolate between them.
- Use a consistent focal-length language; avoid abrupt FOV pumping unless deliberately used as a transition.
- Keep a text-safe region and test it at common viewport ratios.
- Use the subject's silhouette as the main compositional anchor.
- Do not tie camera position to raw scroll pixels; map scroll to normalized chapter progress and clamp it.

## 6. Sound and preload strategy

**Studio-documented:** synchronized scene cues and a custom progressive preloading sequence were part of the experience. Performance and responsive behavior for detailed 3D environments were identified as key challenges.

**Implementation proposal:**
- Deliver the first scene with the minimum assets needed for a useful opening.
- Preload a low-cost preview for the next chapter, then upgrade to final assets when bandwidth and memory permit.
- Gate heavier models/textures by chapter visibility and connection/device budget.
- Show explicit loading progress only when it is meaningful; avoid a long opaque wait before first content.
- Audio must be opt-in for a new portfolio and should have a clear mute control. Use scene transitions as sound cue points only after a user gesture.

## 7. Performance risks to test

- Texture memory pressure from multiple large scenes.
- Long shader compilation stalls during chapter transitions.
- Too many transparent/transmissive layers causing overdraw.
- Excessive bloom and postprocessing bandwidth.
- Mobile GPU thermal throttling and reduced sustained frame rate.
- Audio autoplay restrictions and delayed decoding.
- Scroll-driven camera changes fighting browser native scroll or touch gesture behavior.
- WebGL context loss, unsupported devices, and browser tab backgrounding.

Suggested controls: cap device pixel ratio, use adaptive render scale, instance repeated particles, compress textures and meshes, lazy-load later scenes, dispose distant chapter assets, limit transparent layers, and offer reduced-motion/static modes.
