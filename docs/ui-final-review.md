# Final UI review (pass 4: Chemistry Match master prompt)

This pass follows `Chemistry_Match_Master_Prompt.md`, phases 1–7. Status labels:

- **Implemented**: in the code.
- **Tested**: checked automatically or by a capture.
- **Observed**: seen in a screenshot.
- **Proposed**: not built.
- **Unverified**: not checked.

Pass 3 is kept below as history.

## Before and after
- Before: `docs/screenshots/v5-before/`, a copy of the pass-3 build.
- After: `docs/screenshots/v5/`, 12 routes × 7 widths, plus `review5/`, `review6/` and `review7/`, the sets the reviewers were given.
- Screenshots are git-ignored.

## What was implemented
- **3D foundation:**
  - `three` only, loaded on demand through `lib/scene3d.ts`.
  - Render on demand (sleeps when idle and when offscreen).
  - Lazy mount and dispose.
  - Static fallback for print and when WebGL is missing; reduced motion respected.
  - Keyboard-operable stage.
  - See `docs/3d-architecture.md`.
- **Models (data in `data/models.ts`, tested):**
  - H₂O: bent, 104.5°, 0.958 Å.
  - CO₂: linear.
  - H₂, O₂, N₂, HCl, HF, CH₄, NH₃.
  - Rock-salt lattices (NaCl, KCl, NaF, MgO, CaO) from real lattice constants.
  - Cu fcc, a = 3.615 Å.
  - Ion ratios for compounds without a modelled crystal, e.g. MgCl₂ is 1 Mg²⁺ : 2 Cl⁻, labelled "not a molecule".
- **Discover (flagship):**
  - The bond preview gives the ΔEN meter and likely bond once one partner is chosen.
  - The prediction face-off appears every third pair.
  - The rings morph into the compound's 3D model at the reveal.
  - "What they make" shows one of three outcomes:
    - an example;
    - several possibilities (e.g. FeCl₂ and FeCl₃);
    - no compound, with a suggested pair.
  - Pairs that aren't textbook compounds get a real answer, e.g. B + C → boron carbide, B₄C.
  - No compatibility percentages.
  - Mobile has a sticky pair tray.
- **One bond rule everywhere:** `appBond` (ΔEN 0.4 and 1.7; metal + nonmetal counts as ionic, and the borderline case is noted). Discover, profiles and the calculator all use it, and it is tested. Profiles explain the rule.
- **Chapters:**
  - Octet lab: predict lose or gain, then see the ion's shells.
  - Ionic: NaCl crystal with neighbor picking, opening with one ion and its 6 neighbors highlighted, next to the 2D lattice.
  - Covalent: molecule explorer opening on N₂, which matches the Lewis panel beside it.
  - Metallic: Cu lattice with the electron sea.
  - Chapter titles use dating names with the formal term alongside.
- **Stories:** "Couples Who Made It", with models for NaCl, H₂O, CO₂, N₂ and Cu.
- **Navigation:** teacher tools are moved into a quiet footer group; "Teacher's edition" leads to the print view.
- **Naming quiz:** diagnoses the specific mistake (Roman numeral, prefix, -ide ending).

## Independent review (fresh agents, screenshots only, no code access)
Scores are out of 10. Each reviewer saw the build as it was at that point.

| Area | A (r1) | B (r1) | C (r2) | D (r2) | E (final) |
|---|---|---|---|---|---|
| Home | 6 | 6 | 7 | 7 | 6 |
| Discover | 5 | 5 | 6.5 | 6 | 7 |
| Match reveal | 3 | 4 | 5 | 5 | 5 |
| Chapters | 5 | 6 | 6 | 5 | 6 |
| 3D models | 5 | 5 | 5 | 5 | 5 |
| Stories | 4 | 3 | 4.5 | 4 | 4 |
| Profile | 6 | 6 | 6.5 | 6 | 5 |

**Fixed after reviews:**
- **Science and consistency:**
  - Na–S, Na–P and Na–H were misclassified.
  - The Na⁺ panel showed 11 electrons.
  - Profile and calculator classifications disagreed.
  - NH₄⁺ was shown as "1".
  - The home figure read as OH, not water.
- **3D:**
  - The H₂O formula wrapped vertically.
  - The NaCl and Cu lattices were illegible.
  - 2D and 3D used different ion colors.
  - Yellow meant two things.
  - The lone pairs were drawn in-plane and too small.
  - The Lewis panel and the 3D model showed different molecules.
- **Layout and polish:**
  - The rail looked struck through.
  - The home caption overlapped at 390.
  - Mobile Discover hid the pair.
  - Discover repeated the card in its left column.
  - Spelling mixed US and UK forms.
- **Reveals:** the B + C reveal dead-ended.
- **Performance:** a render-loop bug froze the match screen.

**Recurring criticisms not fixed:**
- Every chapter uses one skeleton with a different hue; all five reviewers said so.
- The elements have no characters or illustration.
- The prediction step is still a 2×2 choice grid.
- The match reveal has no full-screen choreography.
- The 3D materials don't match the flat poster style.
- Covalent is long (about 7,500px).
- Names reads like a worksheet.
- CaCO₃ has no model.
- Hydrogen is white in 3D (CPK) and blue on its card.
- Two reviewers think the rings motif resembles Raya's logo.
- "Show rubric evidence" is still in the footer.

All of these are **proposed**. Scores rose for Discover and the match reveal and stayed flat for 3D and stories. Reviewer E still found legibility problems in the lattices; some of the fixes that address them landed after E's screenshots were taken and have **not** been re-reviewed.

## Tests and checks (final code)
- **Tested:**
  - vitest 72/72: chemistry, naming diagnosis, model geometry, lattice coordination (NaCl 6, Cu 12), ion ratios, shell sums, pair outcomes, `appBond`.
  - tsc clean; `next build` static export OK.
  - `scripts/shots.mjs --all`: 12 routes × 7 widths, no console errors and no horizontal overflow.
  - `scripts/flow.mjs`: the Discover match and reset flow works; axe is clean on all 12 routes.
  - `scripts/verify-extra.mjs`: touch-emulated swipe fills a slot, the reduced-motion match is visible, the keyboard focus outline is visible, and the print PDF is 29 pages.
- **Lighthouse (static build, desktop headless, scores are performance/accessibility/best-practices):**

  | Route | Scores | TBT |
  |---|---|---|
  | / | 100/100/100 | 20 ms |
  | /discover | 100/100/100 | — |
  | /covalent | 100/100/100 | — |
  | /ionic | 100/100/100 | — |
  | /metallic | 99/100/100 | — |
  | /success-stories | 99/100/100 | — |

  The home TBT was 460 ms before the hero WebGL load was deferred.

## Rubric evidence
See `docs/rubric-coverage.md`. No points are claimed for class time or self-evaluation. Sources and the rubric stay in the teacher view.

## Limitations (unverified)
- No physical phone (only Playwright device emulation and CDP touch).
- No paper print (only a generated PDF).
- No screen-reader session.
- 3D was checked in headless Chromium with software GL only, not Safari or Firefox and not a real GPU.
- Science references: PubChem was blocked by reCAPTCHA. Geometries use standard experimental values.

---

# History: pass 3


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
