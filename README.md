# Chemistry Match

An interactive honors chemistry field guide. Six chapters cover shell stability, bonding, polarity and naming. The app uses Next.js static export and stores progress only in the browser.

Run `npm ci`, then `npm run dev`. Use `npm test` for chemistry and content checks and `npm run build` to generate the static site in `out/`.

Chapter explanations are in `content/`, the electron models in `data/lewis.ts`, and the polarity boundaries in `data/cutoffs.ts`. The defaults come from the project specification. Review the explanations in your own words and confirm the thresholds with your teacher.

Use /rubric for self-evaluation and to highlight a local copy of the assignment rubric. Use /print to save the illustrated edition with your current selections.
