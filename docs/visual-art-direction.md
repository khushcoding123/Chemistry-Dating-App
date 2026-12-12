# Visual art direction (pass 3)

All references below were opened and captured at 1440×900 during this pass. Six came through the in-app browser (Awwwards' live front page and its Site of the Day links). The rest were captured headlessly with Playwright (`scripts/_refs.mjs`). Captures are kept locally in the session scratchpad. Twelve of them, plus the site, went to the independent reviewer (`docs/screenshots/review1/refs/`, git-ignored).

**Not reachable:**
- The NYT interactive (bot wall, 403).
- Awwwards' `/websites/` and `/sites/*` pages to headless Chrome (403). Opening them in the in-app browser worked, and the winners were captured from their own domains.
- ciechanowski.me (certificate error), plus one Pudding story URL (404).

None of those are described below as inspected.

## Galleries opened
| Gallery | What it showed |
|---|---|
| [awwwards.com](https://www.awwwards.com/) | Site of the Day for 11 Dec 2026, plus nominees and winners. Six winners opened directly (below). |
| [godly.website](https://godly.website/) | A masonry wall of motion pieces. The site itself is a quiet left text column with the work as the only color. |
| [siteinspire.com](https://www.siteinspire.com/) | Category links set as large type instead of chips. Featured: "Alma Cecilia Suarez edits pictures." with huge red type and one red dot. |
| [land-book.com](https://land-book.com/) | Mostly SaaS landing pages, a useful map of what to avoid: centered headline, pastel gradient, product screenshot in a rounded frame. |
| [mobbin.com](https://mobbin.com/) | Headline with app icons set inline in the type ("Where [icon] teams…"). |
| [layers.to](https://layers.to/) | A feed of shots. Standout: a cluster of numbered circles at different sizes forming one object. |
| [pudding.cool](https://pudding.cool/) | Covered below. |

## References studied
| # | Reference | Type | What makes it work | Principle taken |
|---|---|---|---|---|
| 1 | [Bumble](https://bumble.com/) | Dating | A full-bleed flat yellow field. The wordmark spans the viewport and photos cut through the letters, so type and image are one object. No cards. | Brand color as a **field**, not an accent. Type at architectural scale. |
| 2 | [Hinge](https://hinge.co/) | Dating | Full-bleed documentary photo, serif headline bottom-left, nav floating with no bar. "Designed to be deleted" carries the brand. | Remove the app chrome. Let one image and one sentence carry the page. |
| 3 | [Tinder](https://tinder.com/) | Dating | White page with one red serif line, "It starts with a swipe." Confidence through emptiness. | One sentence, one color. The empty space belongs to it. |
| 4 | [Feeld](https://feeld.co/) | Dating | Full-bleed photo, headline stepped diagonally across three lines. | Asymmetric type placement can create motion without animation. |
| 5 | [Raya](https://www.raya.app/) | Dating | Almost nothing. The mark is **two interlocking rings**. | Two overlapping rings already mean "a pair" to everyone. This became our core motif, because in chemistry it also means orbital overlap. |
| 6 | [The Evolution of Trust](https://ncase.me/trust/) | Interactive education | The background is the subject: a network of characters joined by lines. Hand-drawn, one big "Play" button. | The scientific drawing **is** the decoration. No ornament that isn't the subject. |
| 7 | [The Pudding](https://pudding.cool/) | Visual essays | Hand-drawn sticker nav. Each story gets a flat saturated color plate (green, red, blue) with its visual inset. Numbered issues. | Flat color plates per story → **one color plate per chapter**. Navigation can carry personality. |
| 8 | [Crokinole (Pudding)](https://pudding.cool/2024/10/crokinole/) | Scrollytelling | Serif reading column, a full-width video and diagram inline. Calm until the interactive moment. | Long reading stays quiet. Interactives get full width. |
| 9 | [Teenage Engineering](https://teenage.engineering/) | Product | Black nav where each item is a small line drawing plus label. Product grid on flat grey, objects photographed like specimens. | Navigation items can be drawings. Present objects as specimens. |
| 10 | [Monument](https://monument.tv/) (Awwwards SOTD) | Studio | Flat red-orange field, a condensed stacked wordmark, a single horizon line. | Condensed heavy type on a flat field. Nothing else needed. |
| 11 | [Monet 100](https://100yearsmonet.com) (SOTD) | Exhibition | A number ("089") as monument, inside a cinematic scene. | A single glyph at monumental size can be the hero → giant chapter formulas. |
| 12 | [La Grande Récolte, Fondation Cartier](https://www.lagranderecolte.com) (SOTD) | Exhibition | Deep wine ground, thin line drawings of objects floating at the edges, serif statement centered. | Line drawings in one weight on a deep color field. |
| 13 | [Rebellion Records](https://www.rebellionrecords.com/) (SOTD) | Music | Black starfield with one chrome mark centered. | Rejected for us: a cinematic dark mood fights long reading. |
| 14 | [Continuance](https://continuance.ai/) and [Griflan Labs](https://labs.griflan.com/) (SOTD) | Experimental | Both open on a loader or gate. | Rejected: gates and loaders cost a student time. |
| 15 | [Rauno Freiberg](https://rauno.me/) | Portfolio | Large text with a huge yellow circle overlapping it. The circle is the brand. | One geometric primitive used at scale is enough identity. |
| 16 | [Readymag](https://readymag.com/) | Tool | Hard red and black color blocks, cropped giant type, real UI panels overlapping. | Overlap and crop instead of boxing. |
| 17 | [Ptable](https://ptable.com/) | Chemistry reference | The periodic table as the navigation. Dense, color-coded by family, instant. | Element-family color coding is the domain's own visual language. Keep it strict. |
| 18 | [Duolingo](https://www.duolingo.com/) | Education game | One mascot illustration, two buttons, everything else removed. | One character and one action. For us the "character" is the element profile card. |
| 19 | [Cosmos](https://www.cosmos.so/) | Social curation | Objects scattered around a centered headline and search. | Rejected as a pattern: floating objects read as decoration unless they carry data. |
| 20 | [Linear](https://linear.app/) | SaaS | Dark product hero with a real UI screenshot. | Noted as the reference for what a "software" look is, which we wanted to move away from. |

## What these sites share, and we lacked
1. **No application chrome.** None of the consumer references use a persistent sidebar. Navigation is a single line (Hinge, Tinder, Bumble) or is itself a designed object (Pudding stickers, Teenage Engineering drawings). Our v3 shell, a 240px sidebar of Lucide icons on grey, was the clearest template marker.
2. **Color as a field.** Bumble, Monument, Pudding and Cartier use flat full-bleed fields. We used color as tints inside white rounded boxes.
3. **One primitive at scale.** Raya's rings, Rauno's circle, Monet's number. We had no single shape. Every surface was a rounded rectangle.
4. **The subject is the art.** Evolution of Trust and Ptable draw the subject instead of decorating around it.
5. **Hard structure, not soft cards.** Teenage Engineering and Readymag separate with flat color changes and hard edges, not shadows.

## The direction chosen: "Valence"
Three shell concepts were built as static pages using real content and captured at 1440:
- `docs/concepts/a-molecule.html`
- `docs/concepts/b-stage.html`
- `docs/concepts/c-periodic.html`

The screenshots are `docs/screenshots/concept-*.png`.

| Concept | What it was | Originality | Usability | Identity | Responsive | Verdict |
|---|---|---|---|---|---|---|
| A, Molecule | White page, 1.5px ink rules. The chapter nav is a chain of atoms joined by bond lines. Crimson plate with two overlapping rings (H and Cl sharing a pair). | High. The rings read as "a couple" and as "orbital overlap" with no text. | High. A familiar top nav with a numbered sequence. | Strong and ownable. | Easy: the chain collapses into a sheet. | **Chosen** |
| B, Stage | Dark ink everywhere, a giant crimson headline, a floating pill dock at the bottom, a white profile card. | Low. It reads as a generic dark dating app, close to Tinder's product UI. | Medium. Long reading in dark mode is tiring, and the dock duplicates mobile OS patterns. | Weak. | Fine. | Rejected |
| C, Periodic | Navigation as a block of periodic tiles (Discover, Oc, Io, Co…). Title right-aligned. Full amber plate with a giant Na⁺. | Medium-high. | Low. Invented two-letter "symbols" (Ov, Ss, Ru) look like real elements and confuse students. | Strong. | The tile grid is awkward on phones. | Rejected as nav. Its **flat color plate with a giant glyph** was kept for chapter openers. |

## Valence system, in one paragraph
Every element is drawn as a **ring**, its outer shell, and how the rings relate *is* the bond:
- **Ionic:** separate rings, with one electron jumping across.
- **Covalent:** overlapping rings with the shared pair in the lens.
- **Polar:** one ring is larger and the pair leans toward it.
- **Metallic:** a lattice of rings in a sea of electrons.
- **Octet:** a closed ring of eight.

The same geometry is the brand mark, the Discover pair, the chapter plates, the home hero, the profile match groups and the footer, so the dating idea (a pair, a match, a lens where two meet) is visible without reading. Around it everything stays disciplined:
- White ground, 1.5px ink structure lines.
- Flat full-bleed color plates per chapter.
- Bricolage Grotesque at 75% width for display, Plus Jakarta Sans for reading.
- Circles reserved for atoms, pills for actions.
- Plates and panels square-cornered; only physical profile cards keep a radius.

## Pass 4: science and 3D references (opened 2026-12-12, headless Chromium, 1440×900)

| Reference | What was actually seen | Principle applied |
|---|---|---|
| PhET *Molecule Shapes* (phet.colorado.edu) | Black title screen with two choices, "Model" (A with two Xs) and "Real Molecules" (bent H₂O). Simple lit spheres with large letter labels. | Separate the idealized model from the real molecule, and say so. Our captions name what each representation is *not*: schematic lone pairs, no electron tracks. Label atoms with large, legible letters. |
| MolView (molview.org, CID 962 water) | A "new MolView" modal over a sketcher toolbar and a 3D pane. Dense, tool-first UI aimed at experts. | What *not* to copy: a research toolbar. This confirmed cutting our viewer chrome to drag, keyboard and Reset. |
| RSC Periodic Table (periodic-table.rsc.org) | A colour-blocked table with temperature, classification, group, block and period filters, plus a cookie dialog. | Colour by family, consistently. Our metal, nonmetal, metalloid and noble-gas colours match across cards, rings, match discs and the face-off. |
| Bruno Simon (bruno-simon.com) | Only the loading state was captured: a glowing ring on a dark grid. The 3D world never loaded headlessly. | Not used as evidence beyond "a single bold 3D gesture". It was not inspected interactively. |
| Rocani *Outreach* (rocani.studio) | A phone mock-up on dark rocks, its screen showing concentric orbit rings. Monochrome photography with one accent. | One object, staged and lit, carries the page. It inspired the match "morph": the two rings become one lit model on the plate instead of sitting in a separate panel. |
| PubChem (pubchem.ncbi.nlm.nih.gov/compound/Water) | **Not inspected.** It served a reCAPTCHA check, which was not bypassed. | No PubChem coordinates were used. Geometries come from standard experimental values; see `3d-architecture.md`. |
