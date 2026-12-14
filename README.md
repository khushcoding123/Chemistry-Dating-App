# Chemistry Match

A dating game for elements. Pick an element, swipe right on the ones it would bond with, and see the real compound every match makes.

Run `npm ci`, then `npm run dev`. `npm test` checks the chemistry, the 3D models and the match scores. `npm run build` writes the static site to `out/`.

- Element profiles and data: `data/elements.ts` (numbers from the Periodic Table Reference for Advanced Chemistry)
- Chemistry score: `lib/match.ts`
- What each pair forms: `lib/pairs.ts`
- Bond-type cutoffs (ΔEN 0.4 and 1.7): `data/cutoffs.ts`

See `PRODUCT.md` for the game rules and `DESIGN.md` for layout.
