# Final UI review (pass 3: creative direction overhaul)

Earlier passes are summarised at the end. This document describes the implementation as it stands now.

## 1. Visual research
Twenty sites were actually opened and captured, plus six galleries; the full list with URLs and observations is in `visual-art-direction.md`:
- Bumble, Hinge, Tinder, Feeld, Raya
- The Evolution of Trust, The Pudding (index and Crokinole)
- Teenage Engineering, Readymag, Rauno, Ptable, Duolingo, Cosmos, Linear
- Awwwards Sites of the Day: Monument, Monet 100, La Grande Récolte, Rebellion Records, Continuance, Griflan Labs

Some pages were blocked or failed and are **not** described as inspected:
- NYT interactive
- Awwwards' `/websites` page to headless Chrome
- ciechanowski.me
- one Pudding URL

## 2. Shell concepts compared
Three static prototypes were rendered with real content at 1440:
- `docs/concepts/*.html`
- screenshots in `docs/screenshots/concept-*.png`

The concepts:
- A, molecule-chain nav plus rings
- B, dark stage plus dock
- C, periodic-tile nav plus plates

**A was chosen** from the renders. B read as a generic dark dating app. C's invented two-letter "symbols" would mislead students. C's flat plate with a giant glyph was kept for chapter openers.

## 3. What changed
| Area | Change |
|---|---|
| Shell | The sidebar, grey ground and bottom tab bar were removed. A sticky white masthead holds the wordmark, the **chapter chain** (atoms 0–5 joined by bonds that turn ink as chapters are opened), a crimson Discover pill and a menu sheet. Grader mode and print moved to the sheet and a compact ink footer. |
| Graphic language | `components/Valence.tsx`: the bond drawn as ring geometry (octet, ionic, covalent and double, polar, metallic, names). It is used in the Home hero (animated once), chapter plates, openers, Discover pair, profile groups and the Bond button. The brand mark is a periodic tile with a shared pair at its edge. |
| Profile card | Now leads with a **portrait**: the element's outer shell at portrait scale on its family color, with valence electrons placed Lewis-style, plus the name in the display face. The stats follow. |
| Home | Split hero (headline beside a crimson plate with the H–Cl rings). Real profile cards beside "Every element has a profile". Six chapter plates in a ruled row that fill with color on hover. A full-bleed formula band. |
| Discover | A full-bleed crimson stage. "Your pair" is two big rings that fill with each element's family color and move by bond type. The stack is three cards deep. Pass and Bond are large round buttons; Full profile is a link. **Match takeover**: both elements as large colored rings meeting, the electrons animating into the overlap, a 168px headline and a rotated bond-type stamp. Swipe mechanics and bond-specific animation were kept. |
| Chapters | Each opener has its own plate (split ionic, leaning polar, lattice, O=O, O–C–O). A sticky **lesson rail** shows the lessons as a chain of atoms. Split lessons alternate sides, with the app-window frames removed. Stage lessons put the model on a full-bleed plate under a big heading. The next chapter appears as a color plate. In Covalent, two supplements collapse into `<details>` (open in print); nothing was removed. Rubric IDs show in the rail, and on lessons only in Grader mode. |
| Supporting pages | Giant condensed titles. Ruled typographic tables. Styled selects. Rubric levels stamp crimson when chosen. Sources are numbered as fine print. The profile page is a family-color plate with a tilted card plus ring-led bond groups and periodic-tile chips. |
| Print | Masthead, rail and footer hidden. Compact openers keep their plates. Two-column lessons. 29 Letter pages. |

## 4. Independent reviews (fresh read-only agents, screenshots and reference captures only, no rationale)
| Page | Review 1 | Review 2 (after review-1 fixes) | Review 3 (final, after review-2 fixes) |
|---|---|---|---|
| Home | 6 | 6 | 6 |
| Discover | 5 | 5 | 6 |
| Discover match | 3 | 5 | 5 |
| Chapters | 5 | 4 | 5 |
| Profile | 5 | 6 | 7 |
| Stories | 5 | 5 | 5 |
| Sources | 4 | 3 | 5 |
| Rubric | 4 | 3 | 4 |

All scores are out of 10, for art direction. The pass-2 review used a 100-point rubric (49–66), so the two scales are not directly comparable.

Corrections made between reviews:
- **After review 1:**
  - element portraits
  - match takeover
  - a nav cut to three things
  - a compact footer with the slogan kept only on Home
  - app-window frames removed
  - unlabeled selected-tab text fixed (white on ink)
  - panel padding
  - empty band above the footer
  - glyph mispositioned by a stray grid-area
  - covalent disclosure
  - ruled tables
- **After review 2:**
  - a visible three-deep stack
  - family colors on the pair and match rings
  - action hierarchy
  - a new brand mark (review 2 said the twin rings echoed Raya's mark)
  - styled selects
  - periodic-tile chips
  - rubric stamps
  - fine-print sources
  - Discover mobile order (a legacy `grid-row` rule)
- **After review 3:**
  - mobile formula-band clipping
  - removed one of three redundant match lines

### What the final reviewer still says (not resolved)
- **No authored image-making.** Every visual is the same ring and dot primitive. There is no illustrated character or portrait system with personality comparable to the Evolution of Trust or Pudding illustrations. This would need bespoke illustration for about 25 elements, which this pass did not produce.
- **Chapter interiors still repeat one rhythm** (heading, text, panel on alternating sides), with white lab cards on color bands, pills for many controls and the bold "claim because…" bullets. Breaking this properly means restructuring lessons, for example a chat thread as the chapter spine or pinned scrollytelling steps that drive each model. That changes how the assignment content is presented, so it was not done without your go-ahead.
- **The Home middle section** (cropped back card, the chapter strip as a feature grid), the **Discover** empty lower-left column, and **Stories** as a formula list without an "announcement" idea.
- **Rubric** still reads as a form beside a dashboard tile.

**The final reviewer's verdict:** "it has a design system, not an art direction." It judged the concept strongest on Home, Discover and Profile, and still mostly verbal on chapter interiors. The site is no longer a dashboard, and the reviewers saw real authorship in the type, plates, chapter glyphs, profile page and match stamp. It does not yet match the reference sites' level of art direction.

## 5. Verification (automated)
- `npm test`: 51/51. `tsc`: pass. `npm run build`: pass (static export).
- `scripts/shots.mjs --all`: 13 routes × 7 viewports (1920 to 360), with no console errors and no horizontal overflow.
- `scripts/flow.mjs`: the Discover journey (bond, keyboard pass, match "Hydrogen + Carbon: Nonpolar covalent", reset) works, and axe (WCAG 2.0, 2.1 and 2.2 A/AA) is clean on 12 routes. Contrast regressions found during the pass (panels on stage bands, footer current link) were fixed.
- Lighthouse on the static export: Performance, Accessibility and Best Practices are 100 on `/`, `/discover`, `/covalent`, `/rubric`, `/sources` and `/profile/Na`. LCP is 0.9s and CLS is at most 0.013.
- `scripts/verify-extra.mjs`:
  - a touch-emulated swipe (CDP, iPhone 13 profile) fills a slot
  - the reduced-motion match renders
  - focus rings are visible
  - the print PDF generates (29 pages) and was inspected page by page
- Scientific content: all lesson text, claims, notes, Lewis structures, models and tables were preserved. Valence-electron counts on the portraits come from the existing element data (noble gases 8, He 2).

## 6. Limitations
- **No human or real-device testing.** Touch emulation is not a phone, and a generated PDF is not paper.
- **No screen-reader walkthrough.**
- **Temporary files:** the concept prototypes (`docs/concepts/`) and review screenshot sets (`docs/screenshots/`, git-ignored) are kept locally.
- **Legacy CSS:** `app/globals.css` still contains dead pass-1/2 shell rules, which `v4.css` overrides. Cleaning them out is a follow-up.
- **`AGENTS.md`** is generated by `next dev` and was left untouched.

---
*Earlier passes.* Pass 1 retuned the palette and type. Pass 2 removed surface AI tells: eyebrows, side stripes, fake phone chrome, card grids. See `ui-audit.md` and `anti-ai-audit.md` rows 1–16.
