# Product: Chemistry Match

**What it is.** A dating game for elements. You pick an element to play as, swipe through other elements' profiles, and like the ones you think it would bond with. A like on a good partner is a match, and the match shows the real compound they form. Static Next.js export; matches and your chosen element live in `localStorage`. No accounts, no backend, no real people.

**Audience.** High-school chemistry students, on phones as much as laptops. They should be playing within seconds, not reading.

**Screens**
- **Swipe** (`/`): pick an element ("Who are you tonight?"), then a 10-card round. Drag the card, use the buttons, or press ← → (↑ = super like). One super like per round: it earns +2 if that card is the best date in the round. A like on a score of 75% or more pops "It's a match!". The round ends with your score (good calls out of 10), your best possible date, your matches and missed connections.
- **Matches** (`/matches`): every pair you've matched, newest first. Tap for the date details.
- **Profiles** (`/elements`, `/elements/[symbol]`): every element's full profile, stats and its top 5 dates. "Play as …" starts a round.
- **Learn** (`/learn`): six short cards (full shell, ionic, covalent, electronegativity, metallic, names and formulas), the score tiers, and sources. Each card has a "Try X + Y" button.
- **Date details** (sheet): score, bond type, what they make (formula, name, ratio), three reasons, and a 3D model when one exists.

**Chemistry score** (`lib/match.ts`). A game rule built from real properties:
- Noble gases: 0%, "Not looking".
- Metal + nonmetal: ionic. 60 + up to 20 for electron fit (1 given = 1 needed is best) + 6 × ΔEN. Nitrides and phosphides −5.
- Two nonmetals: covalent. A famous molecule (H₂O, CO₂, CH₄, NH₃) 95, another real one 86, several possible 70, otherwise 56.
- Two metals: metallic, 42 (62 for a known alloy). Metal + metalloid 30. Metal hydride 60.
- No single definite compound: capped at 72.
- Tiers: 90+ Perfect match, 75–89 Great match, 50–74 It's complicated, 1–49 Just friends, 0 Not looking. 75+ is a match.

**Writing rules.** No paragraphs. Bios are one line in the element's voice. Reasons are three short bullets. Every personality trait points at something real (Na: soft enough to cut; F: highest χ; Br: liquid at room temperature).

**Not in this version.** The teacher's edition, rubric, rubric evidence and print pages were removed.
