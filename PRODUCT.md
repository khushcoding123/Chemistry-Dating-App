# Product: Chemistry Match

**What it is.** An interactive honors chemistry field guide to chemical bonding, presented as a dating app. Elements have dating profiles. Two elements bond (they "match") when their electrons work out. It's a static Next.js export. Progress lives in `localStorage`. There are no accounts, no backend and no real people.

**Audience.** Honors high-school chemistry students and their teacher, who grades it with the rubric. Desktop first, since it's used in class or for homework. It has to work on phones too.

**Core interactions**
- **Discover** (`/discover`): a swipe deck of element profiles. Pass or bond by dragging, with the buttons, or with ← and →. Two bonds fill the pair, and the match reveal shows the predicted bond type with a link to the lesson that explains it.
- **Chapters** (`/how-it-works`, `/ionic`, `/covalent`, `/metallic`, `/attraction`, `/names`): one story-and-science row per lesson, with interactive models (Lewis transfers, lattice, heat toggle, ΔEN calculator, name builder).
- **Profiles** (`/profile/[symbol]`): the full element card plus the elements it's compatible with.
- **Project pages**: Success Stories, Sources, Self-Evaluation (rubric) and the Print edition. Grader mode highlights the evidence for each rubric line.

**Print requirement.** `/print` must produce a readable Letter PDF of every chapter, Success Stories, Sources and the rubric, with the user's rubric selections.

**Experience goals.** Playful but credible. The dating framing makes the chemistry stick, and it never gets in the way of the science. No scores on people, no streaks, no artificial urgency.
