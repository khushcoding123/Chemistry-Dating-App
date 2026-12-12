# Anti-AI audit (pass 2)

Evidence: `docs/screenshots/after/*.png`. These were captured during this pass and overwritten after each iteration. The original v1 baseline is in `docs/screenshots/baseline/`. Both folders are local and git-ignored.

Severity: P0 broken, P1 major, P2 noticeable, P3 polish.

| # | Page / component | AI pattern | Why it reads generic | Alternative implemented | Sev |
|---|---|---|---|---|---|
| 1 | Chapters, every lesson | Repeated section skeleton (eyebrow, H2, text, callout) beside a boxed visual | The same composition 25 times means no direction | Two compositions by content. **Split**: the sticky visual is pinned while the text scrolls (scrollytelling). **Stage**: the model gets a full-width tinted band with the text above it on its own grid. Used for i4, c6, m2, e2, e3, n1. | P1 |
| 2 | Chapters, header | Bordered page-head box with rubric pills | Template chrome | Chapter hero: 5rem title, "Chapter N + formal name" line, a giant motif glyph (Na⁺, O=O, Cu, δ−, CO₂) in the chapter tone, and a ruled lesson index that replaces the pills | P1 |
| 3 | Chapters, "The science" + "Rubric · X · I1" | Eyebrow plus pill above every H2 | Impeccable bans it outright | Removed both. The rubric ID becomes marginalia beside the H2 at ≥1024 px, inline below that, with the full name in visually hidden text. | P1 |
| 4 | Phone frames | Fake device chrome (10:00, battery, back chevron, heart) | Decoration pretending to be UI | App sheet: border, soft depth, a plain title. Kept for the chat beats, where the dating metaphor earns it. Received chat bubbles in brand crimson. | P1 |
| 5 | Octet onboarding | Sparkle icon and "◎" glyph | Unicode and icon stand-ins | Neon shell SVG: 2 + 8 electrons on two orbits | P2 |
| 6 | Claims | Side-stripe blocks (`border-left`) | The most-cited AI tell | Ruled list with a small rotated tone mark | P2 |
| 7 | Lattice / electron sea | Pastel red and blue blobs | Unrelated colors | Ions use the element-family tokens (Na⁺ metal amber, Cl⁻ nonmetal blue). Electrons are brand crimson. The crack is a dashed brand line. The ground is white on a tone band. | P2 |
| 8 | Lewis diagrams | Purple and orange marks | Off-system | Dots crimson (one atom), crosses blue (the other). The distinction is kept and made consistent. | P3 |
| 9 | Success Stories | Six identical rounded cards | Card grid as structure | Editorial rows: giant formula with subscripts colored by bond type, name, type label, the element pair inline with the pun, and the fact | P1 |
| 10 | Sources | Flat run-on list with a "Read source ↗" suffix | Afterthought | Grouped (Class materials / Textbook / Reference data), hanging numerals, `<cite>`, links named by domain, a sticky notes column | P1 |
| 11 | Rubric | Dense 6-column table of identical buttons | Spreadsheet, not a decision UI | Criteria list: name, live score, formatted evidence chips (I2 NaCl), equal-width level buttons. A dark sticky tally with a big total, bonuses, and a styled .docx picker. | P1 |
| 12 | Home | Kicker above H1; progress dashes at zero | Eyebrow; decoration with no data | Kicker removed. Progress only shows once a chapter is opened. Success Stories teaser added in the giant-formula voice. | P2 |
| 13 | Discover | Flat single card, generic dot "spark" | Not a deck, a weak reveal | Two cards stacked behind. The match draws the bond: one electron travels for ionic, a shared pair meets for covalent, a three-electron sea for metallic. Caption says what happened. | P1 |
| 14 | Profile page | Name shown three times, weak hierarchy | Repetition | The card is the hero (visually hidden h1), with "Who Sodium bonds with" beside it and 44 px element chips | P2 |
| 15 | Sidebar | Inset color bar on the current item | Side stripe | Tint plus weight | P3 |
| 16 | Footer | "Sources ↗" on the Sources page itself | Self-link | Hidden on /sources | P3 |

## What was kept on purpose
The flame-test palette and category tokens, the periodic-tile profile card, the swipe physics, the numbered chapter journey, and the copy voice. The independent reviewer separately named the giant chapter glyphs, the Success Stories rows and the attraction map and calculator as the strongest elements.


---

# Pass 3: compared against real reference sites

Pass 2 removed surface tells. Next to the 20 sites actually opened (`visual-art-direction.md`), the remaining problem was the **architecture**.

| # | Generic architecture | Evidence (v3) | What the references do | Pass-3 change |
|---|---|---|---|---|
| 17 | Persistent dashboard sidebar | 240px Lucide sidebar on every page | No consumer reference uses one. Nav is a single line or a designed object (Pudding stickers, Teenage Engineering drawings). | Removed. Sticky masthead with a **chapter chain** (atoms joined by bonds), a Discover pill and a menu sheet. Bottom tab bar removed. |
| 18 | Grey app background | `--paper #f5f5f8` | White, or flat brand fields (Bumble, Monument) | White ground. Color comes only as full-bleed plates. |
| 19 | Rounded white panels on grey | Every section, model and sheet | Hard edges, color changes (Teenage Engineering, Readymag) | Square ruled panels. Only the physical profile card keeps a radius. |
| 20 | No ownable primitive | Rounded rectangles everywhere | One primitive at scale (Raya rings, Rauno disc) | **Valence rings**: the bond drawn as ring geometry, used everywhere. |
| 21 | Dating idea only in copy | Reviewer: "the metaphor lives in the copy" | Hinge and Bumble show people | Pair rings that move by bond type, match takeover with a stamp, element portraits (shell plus valence electrons) on every card. **Only partly solved** (see final review). |
| 22 | Identical chapter openers | Same split, different tint | Pudding: one plate per story | Each opener has its own plate composition: split ionic plate, leaning polar plate, lattice, O=O overlap, O–C–O chain. |
| 23 | 8,600px covalent page with no wayfinding | | Scrollytelling with a pinned rail | Sticky lesson rail. Two supplements collapsed into `<details>` (open in print). Nothing removed. |
| 24 | Footer and header as app chrome | Grader toggle, print, three links in a crowded top bar | Minimal nav | Grader mode and print moved to the menu sheet and a compact footer. |
| 25 | Zebra tables, native selects, settings-style rubric buttons | Stories, Names, Rubric | Typographic tables | Ruled tables with display-face headers, styled selects, rubric levels as pills that stamp crimson when chosen. |

**Still generic, per the final independent review:**
- The repeated split-lesson rhythm inside chapters.
- White lab cards on color bands.
- Pills used for many kinds of control.
- The bold "claim because…" bullet pattern.
- No authored illustration or character.

---

# Pass 4: dating-first, 3D, independent review rounds

Independent reviewers A–D saw only screenshots. These are the generic or broken patterns they found and what changed.

| # | Finding | Status |
|---|---|---|
| 26 | The match reveal was a static pair of discs, and some pairs ended in an empty "more than one possibility" panel. | Fixed: the rings now morph into the compound's 3D model in place; each reveal states what the pair makes, a real alternative (FeCl₂ and FeCl₃, B₄C) or a suggested famous pair. |
| 27 | A six-button 3D toolbar was repeated everywhere. | Fixed: drag, scroll or pinch plus a keyboard-operable stage; only Reset, Pause and the style toggle remain visible. |
| 28 | The NaCl and Cu lattices were unreadable jumbles. | Fixed: narrow field of view, isometric view, a cell outline; NaCl is a 3×3×3 block that opens with one ion and its six neighbours highlighted; Cu is 2×2×2 with a visible electron sea. |
| 29 | Ion colours flipped between 2D and 3D, and yellow meant two different things. | Fixed: ions use the app's amber (cation) and blue (anion); the electron sea is pale blue; lone pairs stay yellow. |
| 30 | A decorative single-atom 3D model sat in Discover's left column. | Replaced with a live ΔEN bond preview once a first partner is chosen. |
| 31 | The prediction step was a bare quiz form. | Partly fixed: it now shows a face-off of both elements with valence electrons and attraction scores. The choices are still a 2×2 grid. |
| 32 | Teacher tools (Sources, Rubric, Print) were in the consumer navigation. | Fixed: they are now one quiet "For the teacher" group in the footer. Reviewers still see "Show rubric evidence" there as fiction-breaking. |
| 33 | The sub-nav progress line ran through the labels so they looked struck through, and the rail clipped headings. | Fixed: the rail is one compact line, the connector line is gone, and anchors scroll clear of the sticky chrome. |
| 34 | Every chapter uses the same skeleton with a different hue. | **Not fixed.** See `ui-final-review.md`. |
| 35 | No character or illustration voice for the elements. | **Not fixed.** It needs bespoke illustration. |
