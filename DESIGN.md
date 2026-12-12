# Chemistry Match design system: "Valence" (v4)

Tokens live in `app/globals.css` (`:root`) and are overridden and extended by `app/v4.css`, which loads last and owns the shell, plates, rings, Discover, chapter openers and lessons. Put new rules in `v4.css`. `globals.css` still holds component internals (profile card, Lewis diagrams, lattice, rubric, sources), and its old shell rules (`.sidebar`, `.topbar`, `.bottomnav`) are now dead code.

Research behind this: `docs/visual-art-direction.md` (20 references actually opened, three rendered shell concepts). Anti-AI rules: `docs/anti-ai-design-research.md`.

## The one idea
**Every element is a ring, its outer shell, and how the rings relate is the bond.** Two overlapping rings mean "a couple" to anyone and "orbital overlap" to a chemist. That double meaning is the brand.

| Relationship | Drawing (`components/Valence.tsx`, `<Rings kind>`) |
|---|---|
| Octet | One closed ring with eight electrons (`octet`) |
| Ionic | Two separate rings: the giver is dashed (shell emptied), the taker solid with eight, and a dotted path carries the electron across (`ionic`) |
| Covalent | Two overlapping rings with the shared pair in the lens; `double` draws two pairs (`covalent`) |
| Polar | Unequal rings, the pair leaning into the larger one, δ+ / δ− (`polar`) |
| Metallic | A 3×2 lattice of cation rings in a sea of electrons (`metallic`) |
| Names | O, C, O chained, two shared pairs per lens (`names`) |

Where the rings appear:
- Brand mark
- Home hero (the rings slide together on load, then the pair appears: the site's single page-load animation)
- Chapter plates on Home
- Chapter openers
- Discover "Your pair" (the two rings fill, then move apart or overlap according to the predicted bond)
- Profile match groups (one ring icon per bond type)
- The Bond button icon
- Footer

Coordinates are integers with no runtime trigonometry, so server and client markup match.

## Color
| Token | Value | Use |
|---|---|---|
| `--ink` | #1c1433 | Text, every structural line (1.5px, `--rule`) |
| `--brand` | #c8264f | Discover stage, primary action, home hero plate, electrons |
| White | #fff | The ground. No grey page background. |
| `--muted` | #5d5770 | Secondary text only |
| Element families | metal #f2a93b, nonmetal #3a7bd5, metalloid #22a094, noble #8a8ca3 | Avatars, profile plates, lattice ions. Never decorative. |

**Chapter plates** (`--plate`, `--plate-ink`). Each is a flat, full-bleed field, never a gradient wash:

| Chapter | Tone class | `--plate` | `--plate-ink` | Composition |
|---|---|---|---|---|
| Octet | `.lilac` | #b4a9ff | ink | One closed ring |
| Ionic | `.peach` | #f2a93b | #3d2100 | **Split plate**: amber giver, blue (#2a5fae) taker |
| Covalent | `.aqua` | #2a5fae | white | Overlapping O=O rings |
| Metallic | `.butter` | #f5c84a | #3d2c00 | Ring lattice filling the plate |
| Electronegativity | `.rose` | #c8264f | white | **Leaning plate**: a 34% pale band, the rest crimson; the glyph moves right |
| Names | `.mint` | #127066 | white | O–C–O chain |

## Typography
- **Display:** Bricolage Grotesque Variable from `wdth.css`, **font-stretch 75%**, weight 800, tracking -0.015em, line-height 0.86–0.98. Used for every h1/h2, the wordmark, numbers, plate glyphs and the footer line.
- **Body:** Plus Jakarta Sans Variable 500, 16–20px / 1.6, measure ≤ 60ch in lessons.
- **Scale:**
  - Home h1 clamp(60px, 8.2vw, 140px)
  - Chapter title clamp(56px, 7.6vw, 128px)
  - Page title clamp(56px, 8vw, 132px)
  - Lesson h2 clamp(36px, 4vw, 60px)
  - Plate glyph up to 220px
- No eyebrows, no all-caps labels, no labels above headings. Rubric IDs show in the lesson rail, and on lessons only in Grader mode.

## Shape
- Circles are only atoms: chain nav, rail, rings, avatars, the round deck buttons.
- Pills are only actions: buttons, filters, the Discover link.
- Plates, panels, models and app sheets are **square-cornered** with a 1.5px ink border and no shadow.
- Only the physical **profile card** keeps an 18px radius and casts a shadow, and only where it sits on a color plate (Discover, profile page), because it is an object you can pick up.

## Layout
- **Shell:** a sticky 72px masthead with a 1.5px ink bottom rule. No sidebar, no bottom tab bar.
  - Left to right: wordmark, **chapter chain** (atoms 0–5 joined by bond lines; the current chapter fills with its plate color, an opened chapter gets an ink dot, and the bond turns ink between two opened chapters), project links, a crimson **Discover** pill, Grader switch, print.
  - Below 1360px the project links move into the menu sheet. Below 1024px the chain moves too, and the masthead keeps only the wordmark, Discover and a round menu button.
  - The menu sheet is a right-hand panel with the chain drawn vertically.
- **Frame:** `main > *` is constrained to 1290px with a gutter of clamp(18px, 3.4vw, 56px). `.bleed` opts a section out to full width. Inside a chapter, `.chapter > *` follows the same rule.
- **Footer:** an ink field with crimson rings and the line "Everyone's just looking for a full shell."
- **Breakpoints:** 1359 (project links), 1023 (chain to sheet; lessons stack), 860 (openers and profile stack), 700, 560 (chapter plates become rows), 440 / 380 (masthead tightening).

## Page compositions
| Page | Composition |
|---|---|
| Home | Split hero: headline on white beside a crimson plate with animated H–Cl rings. Then the Na/Cl profile cards beside the "Every element has a profile" text. Then six **chapter plates** in a ruled row (number, ring diagram, name), each filling with its color on hover. Then the dark formula teaser. |
| Discover | A full-bleed **crimson stage**. Left: the headline, then "Your pair" as two big dashed rings that fill and move by bond type. Right: filters, the three-deep card stack, round Pass / Bond (ring icon) buttons, Full profile. Mobile order: headline, deck, pair. |
| Chapter | **Opener**: title block on white plus the chapter's color plate with glyph and rings (each chapter has its own plate composition). **Sticky lesson rail**: lessons as a chain of atoms; the one in view fills, passed ones go ink. **Split lessons** alternate sides (`.flip`); the visual sits on a 16% plate tint, sticky. **Stage lessons** (i4, c6, m2, e2, e3, n1): text on its own 5/7 grid, then the model on a full-bleed plate band. **Pager**: the previous chapter as a quiet link; the next chapter as a big plate in its own color. |
| Profile | The element-family color plate holds the tilted profile card. Right: "Who X bonds with", grouped by bond type, each group led by its ring icon. |
| Stories / Sources / Rubric | Calm editorial: a giant condensed page title, ink rules, no boxes. They keep their pass-2 structures (formula rows, grouped citations, criteria list plus dark tally). |
| Print | No masthead, rail or footer. Small openers with the plate kept (`print-color-adjust: exact`). Two-column lessons. |

## Motion
| Moment | Spec |
|---|---|
| Home rings | Rings slide in from ±60px (1.1s, `--ease-out`), then the shared pair scales in (0.5s, starting at 1.05s). Once per load. |
| Card drag / exit | Unchanged: 1:1 motion values; commits at 120px or 500px/s; spring exit x ±560, rotate ±18°. |
| Pair rings | Ring positions transition over 600ms `--ease-out` as the bond kind resolves (ionic apart, covalent overlap, metallic touching, not-looking far apart). |
| Match reveal | Unchanged bond-specific electron animation. |
| Rail | The active atom scales to 1.25 and fills (200ms). |
| Hover | Chapter plates fill with color (220ms), the next-chapter arrow moves 8px. Gated by `(hover: hover)`. |
| Reduced motion | Ring and pair animations are off, transitions are off, and the match still renders. |

## Navigation (pass 4)
- Masthead: wordmark, the chapter chain (atoms 0–5, tooltip shows the real term first, then the dating label), a crimson Discover pill and a menu sheet.
- The chapters use dating labels, and the formal chemistry term always stays visible next to them:
  - What I'm Looking For (Octet Rule)
  - Opposites Attract (Ionic)
  - Sharing Is Caring (Covalent)
  - The Group House (Metallic)
  - Compatibility Lab (Electronegativity)
  - Making It Official (Names & Formulas)
  - Couples Who Made It (Success Stories)
- Consumer navigation never shows Sources, Rubric or Print. The footer has a quiet "For the teacher" group: "Show rubric evidence" and the Teacher's edition (`/print`), which links to `/sources` and `/rubric`.

## 3D (pass 4)
See `docs/3d-architecture.md`. These are the rules:

**Where 3D appears**
- Only where the model explains the concept:
  - the shell model of the active element and the compound on Discover
  - the octet lab
  - the NaCl lattice with neighbor picking
  - the molecule explorer
  - the Cu electron sea
  - the Home hero water molecule
- Never one canvas per card.
- Story compounds (NaCl, H₂O, CO₂, N₂, Cu) each get a model; CaCO₃ does not yet.

**How it looks**
- Viewers sit on a dark ink stage (`.v3stage`), or transparent on a crimson plate (`.onstage`).
- Controls are slim: drag, scroll or pinch, plus keyboard on the focused stage (arrows rotate, + and − zoom, 0 resets). Only Reset, Pause and the ball-and-stick / space-filling toggle are visible.
- One color code across 2D and 3D: cations amber, anions blue, metals copper, electron sea pale blue, lone pairs yellow. Molecules keep CPK atom colors (H white, O red, C black, N blue) and say so in the caption.
- Lattices open in a narrow-FOV isometric view with a cell outline. NaCl is a 3×3×3 block that opens with the central ion and its six neighbors highlighted. Cu is 2×2×2 fcc.
- The Home hero loads WebGL only after the first interaction (or 5 s), so it stays off the load path. Its static fallback is the H₂O formula.
- The caption always states what the representation is *not* (schematic lone pairs, no electron tracks, a conceptual sea, no molecules in a lattice).

**What 3D never replaces**
- A required Lewis diagram or a written explanation.

**Fallbacks**
- Print and no-WebGL show the static fallback.

## Discover (pass 4)
- **Left column:** the pair rings. Once one partner is chosen, a **bond preview** shows "A + B?" with a ΔEN meter (0.4 and 1.7 marks) and the likely bond. With no partner, nothing extra is shown, because the card already says it.
- **Mobile:** the pair tray sits sticky under the header, so the pair stays visible while swiping.
- **Prediction:** every third pair (starting with the second) shows a face-off of both elements (valence, attraction) and asks "What happens to their electrons?" with four choices, plus a Skip button.
- **Reveal:**
  - It shows the takeover. When the pair has a modelled compound, the rings morph into the 3D model in place (immediately under reduced motion), then **What they make**.
  - **Example:** shows the formula, the name, the ratio and why, with a 3D model.
  - **Several:** lists the options, for example FeCl₂ and FeCl₃, or NO, NO₂ and N₂O₄.
  - **None:** a noble gas, plus a suggested famous pair so the reveal never dead-ends.
  - No compatibility percentages.
  - Focus moves to the match heading, and "Keep swiping" returns focus to the deck.

## Anti-patterns (do not reintroduce)
- Sidebars, bottom tab bars, grey app backgrounds.
- Rounded white cards as section wrappers.
- Soft grey shadows.
- Gradient washes, glow, glass.
- Eyebrows above headings, all-caps labels.
- Heart icons for "bond" (use `BondIcon`, the overlapping rings).
- Colors without meaning.
- Ambient or scroll-triggered entrance animations.
