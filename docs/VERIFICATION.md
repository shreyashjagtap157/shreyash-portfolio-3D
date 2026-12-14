# Verification record

Run in headless Chromium 131 (system build from the npm package @sparticuz/chromium), against `npm run preview` of this commit.

## Automated: `npm run verify` (scripts/verify.mjs)
Result: **PASSED, 0 failures**.
- Hero name renders; theme selection and persistence across reload.
- All six chapter labels change in order as sections scroll into view.
- Horizontal overflow: none at 360, 768, 1280 and 1920 px (document width equals viewport).
- axe-core: 0 violations on mobile and desktop.
- Browser console warnings and errors: 0.

## Defects found and fixed in this pass
1. **Horizontal overflow on narrow screens.** The scramble routine turned spaces into glyphs, so headings became one unbreakable word. Spaces are now kept, and headings wrap.
2. **Nav not fixed.** A stylesheet rule set `.nav` to `position: relative`, so it scrolled away. The rule now targets only the page layers.
3. **Failed third-party font request.** Fonts were loaded from Google Fonts. Inter and Space Grotesk are now self-hosted under `public/fonts/` (SIL Open Font License, licence files included).
4. **Heading readable only after several seconds.** Scramble ran per frame, so long headings took seconds. It is now time-based (1 second) and screen readers get the real text.
5. **Scene motion depended on frame rate.** Easing was per frame. It is now time-based damping.

## Visual checks (screenshots in this folder)
- `desktop-hero.png`, `desktop-about.png`, `mobile-hero.png`: layout and text are clear; the lattice sits right on desktop and below the text on mobile.
- `desktop-projects-scramble-midway.png`: captured mid-scramble. Kept to show the transition state.

## Open
- **Crystal vs body text at 1440 px (calculated, not observed).** The stage settles at x = 4.0 with scale 0.8 on screens 1200 px and wider. At 1440 px one world unit is about 165 px, so the crystal's left edge sits near x = 1261 px and the body text column ends near 1230 px. Only the faint outer halo reaches the column edge. The headless renderer ran the scene at about 0.5 fps, so it never settled and screenshots can't confirm this. Check on a real display.
- The scroll cue on mobile overlaps the bottom nodes slightly.
- Frame time and phone performance are not measured (SCENE_SPEC test plan step 7).
