# Initial UI audit (baseline)

Screenshots of the state before the redesign are in `docs/screenshots/baseline/`: 13 routes at 1440 and 390 px, plus home and discover at all 7 viewports. They are kept locally and git-ignored. They contain no personal data apart from the author name already on the print page.

## 1. Product understanding
A static Next.js chemistry field guide with a dating-app framing. Routes: `/`, `/discover`, six chapters, `/profile/[symbol]` (24 elements), `/success-stories`, `/sources`, `/rubric`, `/print`. There's no auth, no backend and no messaging, so I didn't audit those. Only these interface states exist: Grader mode, the menu dialog, the grader checklist popover, deck match / done / empty-pair states, and the interactive models.

## 2. Scores (baseline)
| Screen | Hier | Type | Color | Layout | Consist | Nav | Motion | Fun | Polish | A11y/Resp | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | 6 | 5 | 4 | 6 | 6 | 7 | 3 | 6 | 4 | 7 | **54** |
| Discover | 5 | 5 | 4 | 4 | 5 | 6 | 4 | 5 | 4 | 6 | **48** |
| Chapters | 6 | 5 | 5 | 6 | 6 | 7 | 5 | 6 | 5 | 8 | **59** |
| Profile | 5 | 5 | 4 | 5 | 5 | 6 | 2 | 4 | 4 | 6 | **46** |
| Project pages | 6 | 5 | 5 | 6 | 6 | 7 | 2 | 3 | 5 | 7 | **52** |

## 3. Issues (Before / After / Why)
| # | Pri | Where | Before (evidence) | After | Principle |
|---|---|---|---|---|---|
| 1 | P1 | Discover, mobile (`discover-390.png`) | The card starts 700 px down, under the page head, tray and a wrapping filter row. The bottom nav covers it. | Compact head, tray as a slim strip, scrolling segmented filter, card above the fold | Primary action visible (Nielsen: visibility) |
| 2 | P1 | Discover | Swiping swaps the card instantly, with no exit and no stack. The "BOND/PASS" stamp is set through React state on every drag frame. Pass and Bond are generic rectangles. | Card flies off in the swipe direction, the next card peeks behind, stamps are driven by motion values, round 64 px deck buttons | Feedback, direct manipulation (Emil) |
| 3 | P1 | Global (`home-1440.png`) | Lavender gradient hero, purple everything, a pastel six-card grid, an icon tile on every card: the impeccable/frontend-design "AI default" | Flame-test palette where category color carries meaning, numbered chapter list | Anti-template; structure as information |
| 4 | P2 | Global | All-caps tracked eyebrows ("THE FIELD GUIDE", "LAB TRAY", "THE SCIENCE"), " · " meta strings, "→" appended to link text | Sentence-case labels, eyebrows removed, icons instead of arrows | Typographic tells |
| 5 | P2 | Typography | Fredoka reads as a children's app next to honors-level content | Bricolage Grotesque display with optical sizing | Brand fit |
| 6 | P2 | Profile card | Category shown only as a small pill. Stats and meter weak. The native `<meter>` renders browser green, off brand. Long `dl` stack. | Periodic tile header in the category color, display-type bio, custom attraction bar, two-column `dl` | Recognition, signature element |
| 7 | P2 | Match reveal | A static heart icon and a text block. Links read "See how this bond works →". | Atoms spring together around a spark. Clear primary and secondary actions. | Rewarding outcome |
| 8 | P2 | Page heads | Every page opens with a bordered, rounded box, and chapter tones fill whole boxes | A tone bar plus heading on paper | Less container nesting |
| 9 | P3 | Home | No sense of progress, though visited chapters are already stored | Six-segment progress bar and "Opened" markers | Progression (Duolingo principle) |
| 10 | P3 | Profile | Compatibility links are bare 11–15 px targets (axe `target-size`) | 44 px symbol chips | WCAG 2.5.8 |
| 11 | P3 | Rubric | Evidence links 14×18 px (axe `target-size`) | 24 px minimum | WCAG 2.5.8 |
| 12 | P3 | /covalent, /print | React hydration attribute mismatch in the console (pre-existing) | Not fixed. Logged as a limitation. | |

## 4. What to keep
The chapter story-and-science rows, the phone-frame chat metaphors, the Lewis transfer animations, the keyboard deck controls, Grader mode, the print edition, the copy voice ("Low maintenance", "Water. Things get explosive."), and solid baseline accessibility.

## 5. AI-pattern audit
Found: purple/lavender gradient hero ✔, repetitive pastel card grid ✔, icon tile above each heading ✔, pill badges on everything ✔, all-caps eyebrows ✔, decorative dot-grid and sparkles in the cover art ✔, bordered box around every page head ✔. No glassmorphism, particles or ambient motion. Each found pattern was replaced with something that carries information. I didn't make the site plain to get rid of them.

## 6. Directions considered
1. **Premium social:** dark, glossy, Hinge-like. Strong, but dark mode fights the long-form science reading.
2. **Playful entertainment:** Duolingo-bright with mascots. Fun, but it undercuts honors-level credibility, which was already the problem with Fredoka.
3. **Editorial dating:** magazine type, restraint. Credible, but it risks being dry and losing the swipe energy.

**Chosen:** editorial structure (left-aligned, numbered sequence, hairlines) with playful interaction concentrated in one place, the card and the swipe and match. Color comes from flame-test chemistry rather than generic "romance pink."

---

# Pass 2 audit (start of the second redesign)

Starting point: the v2 site. Its screenshots were overwritten in place during iteration, and the work is uncommitted, so there is no separate v2 snapshot. Below is the v2 self-score and the first independent review, taken mid-pass, after the chapter and supporting-page rework but before the review fixes.

| Page | v2 self-score (old rubric) | Independent review 1 (new rubric) |
|---|---|---|
| Home | 86 | 58 |
| Discover | 87 | 55 |
| Chapters | 78 | 56 |
| Profile | 79 | 44 |
| Stories | 72 | 65 |
| Sources | 72 | 54 |
| Rubric | 72 | 56 |

The gap between my self-scores and the reviewer's is the main finding. My v2 numbers were inflated. The reviewer judged that the dating concept lived in the copy, while the visual system still read as a "well-tuned SaaS docs shell."

Issues found in pass 2 (detail in `anti-ai-audit.md`):
- **P0:** chapters didn't stack below 1024 px (a specificity bug from v3).
- **P0:** React hydration mismatch on /covalent and /print.
- **P1:** a repeated lesson skeleton, eyebrows, fake device chrome, card grids on Stories, a flat Sources list, a spreadsheet-like Rubric, a flat deck and a weak match moment.
- **P2/P3:** the profile name repeated, side stripes, a footer self-link, and the hero dot overlapping card text.


---

# Pass 3 audit (start of the third redesign)
Starting point: the pass-2 site (screenshots preserved in `docs/screenshots/v3-before/`). The pass-2 independent review scored pages 49–66/100 and called it "closer to the template." Root causes found by comparing against real reference sites:
- The dashboard shell: sidebar, grey ground, rounded white panels.
- No ownable graphic primitive.
- The dating concept visible only in copy.
- One template for every chapter.

Full table: `anti-ai-audit.md` (rows 17–25). Research: `visual-art-direction.md`.

---

# Pass 4 audit

The baseline is the pass-3 build. Its screenshots are in `docs/screenshots/v5-before/`, captured at the same 7 widths as before. The pass-4 rendered baseline matched the reviewers' findings on 12 routes.

| Priority | Finding | Outcome |
|---|---|---|
| P0 | No 3D, even though the assignment and brief ask for 3D models. Discover's payoff only *named* a bond type and never showed a compound. | Fixed. A three.js foundation, plus models in Discover, octet, ionic, covalent, metallic, stories and Home. |
| P0 (found in pass 4) | The render loop doubled its frame count every frame (a 524k-render freeze on the match screen). | Fixed and documented in `3d-architecture.md`. |
| P0 (found by reviewers) | Discover and the profiles labelled Na–S, Na–P and Na–H as polar covalent. The Na⁺ panel drew 11 electrons. | Fixed. `appBond` applies one rule everywhere (tested), and the ion panel stays hidden until the student predicts. |
| P1 | The consumer navigation exposed Sources, Rubric and Print. Chapter labels were formal only. | Fixed with dating labels plus the formal terms. |
| P1 | The name quiz only said "Try again". | Fixed. It now diagnoses the mistake (tested). |
| P2 | The match H₂O formula wrapped vertically. The home caption overlapped at 390. Mobile Discover hid the pair. | Fixed. |
| P2 | Covalent is still long (about 7,500px); Names still reads like a worksheet. | Open. |
