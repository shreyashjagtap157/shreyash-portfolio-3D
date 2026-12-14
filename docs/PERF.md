# Build performance record

Measured on commit acd1000 with `npm run build` (Vite 8, production). Sizes are from `dist/assets`, including all JavaScript and CSS.

| File | Raw (KB) | Gzip (KB) |
|---|---:|---:|
| Scene-C4uhuYrC.js | 774.4 | 202.9 |
| index-BDXFpS-d.css | 15.4 | 4.0 |
| index-CfGK7UNb.js | 166.8 | 53.6 |
| **Total** | **956.6** | **260.6** |

## What this does and does not cover
- Bundle sizes only. These are measured, not estimated.
- Frame time, memory, and phone performance are **not measured**. Test plan step 7 in SCENE_SPEC.md is still open. Record those figures here after measuring on a real device.
- Scene chunk budget (SCENE_SPEC.md section 7a): under 300 KB gzipped beyond three.js. Check the scene chunk above against it.
