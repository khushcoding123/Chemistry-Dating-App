# Rubric coverage

This maps every required item in *Chemical Bonding Project (Test Grade)* to where it lives on the site, and records how it was checked.

The assignment is worth 35 points: 32 for content and neatness, plus 3 additional. This map shows where each item's evidence lives. It does not award points.

Every required explanation and diagram is on its chapter page and does not depend on playing Discover. All of them are also on `/print` (the Teacher's edition). Anchors such as `#i2-nacl` link straight to a lesson. Turning on "Show rubric evidence" in the footer lists them all.

**Status key**
- **Checked**: the text was read against the requirement and the interaction was run in a browser during this pass.
- **Automated**: covered by a unit test (`tests/*.test.ts`).
- **Review**: the student should reread it and make sure it is in their own words.

## Octet Rule (/5): `/how-it-works/`

Chapter label: "What I'm Looking For"

| Requirement | Where | Evidence | Status |
|---|---|---|---|
| Why atoms form bonds | `#o1` "Why form a bond?" | Text: a lower-energy arrangement, energy released, attraction balanced against repulsion at bond length | Checked |
| What the octet rule is | `#o2` "What counts as a full shell?" | Text: eight outer electrons, neon 2s²2p⁶, hydrogen's and helium's duet. The note says it is a pattern with exceptions. | Checked |
| Octets in cations and anions | `#o3` "When a profile changes charge" | Text: Na loses its 3s electron and matches Ne; Cl gains one and matches Ar; why cations are + and anions −. **Octet lab** (new): pick Na, Mg, Cl or O, predict gain or lose, then compare 3D shell models and a before/after table. | Checked. Shell counts automated (`SHELLS` sums to Z). |

## Ionic Bonding (/5): `/ionic/`

Chapter label: "Opposites Attract"

| Requirement | Where | Evidence | Status |
|---|---|---|---|
| What it is and which atoms form it | `#i1` | Metal plus nonmetal. Transfer explains the charges; **the bond is the attraction between ions**. | Checked |
| Two formation examples with electron-dot diagrams | `#i2-nacl`, `#i2-mgcl2` | Animated Lewis transfers: Na· plus Cl (7) gives [Na]⁺[Cl]⁻; Mg plus 2 Cl gives Mg²⁺ and 2 Cl⁻. Replay is available. | Checked. Lewis electron counts automated (`validateLewis`). |
| How valence electrons relate | `#i2-*`, `#i3` | Electrons transferred equal the ion charge; group-to-ion rule, with the transition-metal caveat | Checked |
| Structure and properties | `#i4` | Text: extended lattice, six nearest neighbors, high melting point (801 °C), brittle, conducts only when molten or dissolved, dissolving in water. Rotatable 3D rock-salt lattice (new): click an ion to highlight its six opposite-charge neighbors. The 2D lattice demo (force, melt, dissolve) is unchanged. | Checked. Six neighbors automated. |

## Covalent Bonding (/5): `/covalent/`

Chapter label: "Sharing Is Caring"

| Requirement | Where | Evidence | Status |
|---|---|---|---|
| What it is and which atoms form it | `#c1` | Nonmetals; a shared pair attracted by both nuclei; what a molecule is | Checked |
| Two formation examples with electron-dot diagrams | `#c2-h2o`, `#c2-co2` | Lewis structures with shared and lone pairs and octet counts | Checked. Automated. |
| Valence electrons | `#c2-*`, `#c3` | Electron bookkeeping; typical bond counts for C, N, O and the halogens | Checked |
| Octet rule in molecules | `#c3`, `#c4` | Octet counting; exceptions BF₃, PCl₅, SF₆ and NO₂ (inside the "Octet exceptions" disclosure, which is open in print) | Checked |
| Types of covalent bonds | `#c5` | Single, double and triple bonds, and coordinate bonding (NH₄⁺). **Molecule explorer** (new): H₂O, CO₂, H₂, O₂ and N₂ in 3D, ball-and-stick or space-filling. | Checked. Geometry automated: H₂O 104.5°, CO₂ 180°, N₂ triple. |
| Properties of covalent compounds | `#c6` | Low melting and boiling points, softness, poor conductivity; intermolecular attractions versus covalent bonds (boiling water); network solids as an extra | Checked |

## Metallic Bonding (/4): `/metallic/`

Chapter label: "The Group House"

| Requirement | Where | Evidence | Status |
|---|---|---|---|
| What it is and which atoms form it | `#m1` | Metal cations in delocalized electron density; pure metals and alloys. Rotatable fcc copper (new) with a labelled *conceptual* electron sea. | Checked. 12 neighbors automated. |
| Properties of metals | `#m2` | Conductivity (electrical and heat), malleability and ductility, luster, melting points. Force demo comparing ionic cracking with metal bending. | Checked |

## Electronegativity (/5): `/attraction/`

Chapter label: "Compatibility Lab"

| Requirement | Where | Evidence | Status |
|---|---|---|---|
| What it is | `#e1` | A bonded atom's pull on shared electrons; Pauling values (F 3.98, O 3.44) | Checked |
| Trend across a period and down a group, and why | `#e2` | Rises across a period (effective nuclear attraction) and falls down a group (shielding, distance). Interactive periodic heat map. | Checked |
| Bond polarity | `#e3` | ΔEN calculator with partial charges and dipole direction. The thresholds are labelled approximate. One rule is used across the calculator, Discover and profiles: 0.4 and 1.7 cutoffs, with metal + nonmetal shown as ionic and the borderline case noted (`appBond`, tested). The table notes how bond dipoles add in bent water (molecular polarity). | Checked (calculator: Na–Cl gives 2.23, ionic) |

## Names and Formulas (/5): `/names/`

Chapter label: "Making It Official"

| Requirement | Where | Evidence | Status |
|---|---|---|---|
| How to name ionic compounds, with two examples | `#n1` | Rules: cation first, Roman numerals, -ide endings, polyatomic ions. Worked examples: NaCl, FeCl₃, CaCO₃. Criss-cross charge balancing. | Checked |
| How to name molecular compounds, with two examples | `#n2` | Prefixes, mono- omitted on the first element, no reduction of subscripts. Worked examples: CO₂, N₂O₄, CO. | Checked |
| Quiz | Name builder, "Quiz me" | Wrong answers now get a specific diagnosis (missing or wrong Roman numeral, prefix misuse, -ide ending) and are never silently corrected. | Automated (`diagnoseName`) |

## Neatness and Grammar (/3)

| Requirement | Evidence | Status |
|---|---|---|
| Organized, readable, consistent | Each chapter has the same anchor structure, a lesson rail and a print edition. Axe and Lighthouse results are in `ui-final-review.md`. | Automated checks only |
| Free of errors | Spelling and notation were reviewed during this pass. | Review: the student should proofread |

## Additional points (+3)

These are not claimed on the student's behalf.

- **Using class time wisely (+1):** decided by the teacher; it can't be verified here.
- **Self-evaluation on the original rubric (+1):** the student completes it. `/rubric` can highlight a copy of the original .docx. All checkboxes start unticked.
- **Sources (+1):** `/sources` holds the citations list (also in the Teacher's edition). The student should confirm the textbook edition and pages, which were not supplied.

## Open items for the student

1. Read every explanation and confirm it is in your own words; rewrite anything that isn't.
2. Confirm the textbook edition and page numbers in Sources.
3. Confirm the teacher approved a website as the "other idea" format.
