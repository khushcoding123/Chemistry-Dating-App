# Design docs
Before changing UI, read `PRODUCT.md` (what the game is, who it's for, the screens) and `DESIGN.md` (tokens, layout rules, how screens fit any size). All styles live in `app/app.css`. Run the checklist in `docs/anti-ai-design-research.md` before shipping a new screen. The other files in `docs/` (ui-audit, anti-ai-audit, ui-final-review, ui-research, visual-art-direction) describe the earlier "field guide" version and are history only.

Verify against `npm run dev -- -p 3100` with `node scripts/shots.mjs <dir> --all` (11 screen sizes; fails on overlap, overflow or console errors) and `node scripts/flow.mjs <dir>` (plays a full round, runs axe). If Playwright's own browser isn't installed, set `PW_CHROMIUM` to a Chromium binary.

Game rules: the chemistry score lives in `lib/match.ts` and is tested in `tests/match.test.ts`. Element data and personalities live in `data/elements.ts`; numbers come from the Periodic Table Reference, and every personality line should point at a real property. 3D models: read `docs/3d-architecture.md` (three.js only, loaded on demand through `lib/scene3d.ts`; geometry lives in `data/models.ts` and is tested).
