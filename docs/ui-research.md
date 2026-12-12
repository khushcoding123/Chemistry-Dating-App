# UI research

How each of the 11 references from the brief was used, and what I could not do with them.

| Resource | How I accessed it | What I took from it | Installed? |
|---|---|---|---|
| pbakaus/impeccable | README via GitHub API | Its list of AI tells: purple gradients, cards nested in cards, a rounded icon tile above every heading, grey text on colored fills. I used its critique-then-audit loop and its anti-slop list in Phase 5. | No. The installer (`npx impeccable install`) runs third-party code and writes skill files. I applied its rules by hand instead. |
| nextlevelbuilder/ui-ux-pro-max-skill | README, plus the `ui-ux-pro-max` skill already installed in this environment | Checklists for token structure, type scale, contrast and touch targets | Already available globally. Nothing new installed. |
| anthropics/skills, claude-code frontend-design plugin | Ran the `frontend-design` skill in this session | Ground the design in the subject. Spend boldness in one place. Avoid the stock looks (cream with a serif, all-caps eyebrows, " · " meta strings, "→" link suffixes, the SaaS card kit). | Plugin already installed |
| Leonxlnx/taste-skill | README via GitHub API (mostly sponsor content) | Little beyond what frontend-design and impeccable already cover. I used composition and template detection as generic principles. | No |
| emilkowalski/skills | README, plus the `emil-design-eng` skill installed locally | Ease-out for entrances. 120–320 ms durations. Press feedback with `scale(.97)`. Animate only in response to user action. Drags should be interruptible and use velocity thresholds. | Already available as a skill |
| microsoft/playwright-mcp | Not installed. I used the project's existing `@playwright/test` install plus the in-app browser instead. | Screenshots at 7 viewports, scripted journeys | Existing devDependency |
| vercel-labs/web-interface-guidelines | README via GitHub API | `touch-action: manipulation`, visible focus rings, targets of at least 24 px (44 px on mobile), keyboard operation everywhere, hydration-safe state | n/a |
| humbleteam/design-review | README via GitHub API | Its format: up to 6 prioritized issues, each written as Before / After / Why. I used that shape in `ui-audit.md`. | No |
| dequelabs/axe-core | Existing `@axe-core/playwright` devDependency | `scripts/flow.mjs` runs the WCAG 2.0 / 2.1 / 2.2 AA tags on 12 routes | Existing |
| GoogleChrome/lighthouse | Existing `lighthouse` devDependency | Run against the static export (`out/`) | Existing |

## Limitations
- I installed no new skills. The external installers run unreviewed scripts and change global config, and the brief warned against both. Equivalent skills were already available.
- Since nothing new was installed, I didn't use Impeccable's 62-rule detector. I did its checks by hand (see `ui-audit.md`, section 3).
- I didn't run a separate read-only reviewer subagent. The three review passes were done in this session against screenshots, so they are self-critique, not an independent review.

## Principles selected
1. Every visual device carries information. Category color marks the element family. Chapter numbers mark the sequence. Tone bars mark which chapter you're in.
2. One signature: the periodic-tile profile card, with real swipe physics and the match reveal.
3. Motion only answers the user: swipe, exit, filling a slot, the match. Nothing moves on its own.
4. Labels are sentence case, with no all-caps eyebrows and no arrow suffixes.
5. Accessibility is a floor, not a feature: axe clean, 44 px targets, reduced motion respected.


## Pass 2: what I actually read (beyond READMEs)
Fetched with `gh api` (read-only, nothing executed or installed):
- **impeccable**: `.agent/skills/impeccable/SKILL.md`, `reference/craft-floor.md`, `reference/critique-rubric.md`. Applied: deleted every eyebrow/kicker, removed the side-stripe claim blocks and nav bar, themed `::selection`, tabular numerals for scores and rubric IDs, one authored motion moment per surface.
- **taste-skill**: `skills/taste-skill/SKILL.md`, `references/layout-v4.md`, `cards.md`, `diagrams.md`, `copy-tells.md`. Applied: equal content edges on a column grid (Sources 8/4, Rubric fluid/300 px), separation by ground change (stage bands, dark tally, dark teaser) instead of more boxes, no caption-explainers under visuals, subject at true size (giant formulas and glyphs). Not applied: its photo-heavy page plans and "one section per screen" rule, which suit marketing sites, not a long-form study guide.
- **emilkowalski/skills**: `skills/gestures/SKILL.md`, `skills/choreograph/SKILL.md` (and the locally installed `emil-design-eng`). Applied: motion values for drag with no state per move, card exit on a spring, dismiss on distance (120 px) or velocity (500 px/s), hover effects gated with `(hover: none)`, staggered reveal only in the match.
- **humbleteam/design-review**: `references/review-rubric.md`. Its 0–4 bands, Nielsen and WCAG citations, and "at most 6 issues" format shaped the reviewer prompts and `anti-ai-audit.md`.
- **ui-ux-pro-max**: the repo tree (`.claude/skills/design-system/references/*-tokens.md`) confirms the primitive, semantic and component token layering. The installed skill already covers it, and DESIGN.md follows that layering.
- **vercel web-interface-guidelines**: full README list. Applied: focus-visible rings, 44 px targets, `touch-action`, keyboard deck, hydration-safe rendering (see the hydration fix).
- **axe-core / Lighthouse / Playwright**: run through the project's existing devDependencies (`scripts/flow.mjs`, `scripts/shots.mjs`, `scripts/verify-extra.mjs`). playwright-mcp was not installed; the project Playwright is equivalent for this use.

Nothing was installed. All guidance was applied by hand.

---

# Pass 4: how the guidance was applied

These are the skill and guideline sources installed in this environment. No new third-party scripts were installed; the only new dependency is `three`, which was reviewed first: MIT licence, no install scripts.

- **frontend-design (Anthropic).** "Spend your boldness in one place" led to the match morph (rings become the lit compound) instead of adding 3D everywhere. The decorative Discover atom was cut.
- **Emil Kowalski (motion).** Spring entrance for the morph (0.7s, low bounce). Motion is skippable: the reveal text is immediately available, and reduced motion swaps instantly. No auto-rotate under reduced motion.
- **Vercel web interface guidelines.**
  - Every control has a label.
  - The 3D stage is keyboard operable: arrows rotate, + and − zoom, 0 resets.
  - Focus moves to the match heading and back to the deck.
  - No layout shift from lazy canvases (fixed aspect ratios).
  - Home WebGL is deferred to the first interaction to protect blocking time.
- **UI UX Pro Max / Impeccable (critique checklists).** Used as the question set for the reviewer prompts: template vs authored, concept legible without copy, generic components.
- **Not used:** Humbleteam design-review. It isn't installed here, and no unreviewed repository was cloned.
