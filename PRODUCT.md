# Product: Chemistry Match

**What it is.** An interactive honors chemistry field guide to chemical bonding, presented as a dating app. Elements have dating profiles. Two elements bond (they "match") when their electrons work out. It's a static Next.js export. Progress lives in `localStorage`. There are no accounts, no backend and no real people.

**Audience.** Honors high-school chemistry students and their teacher, who grades it with the rubric. Desktop first, since it's used in class or for homework. It has to work on phones too.

**Core interactions**
- **Discover** (`/discover`): the flagship. A swipe deck of element profiles with a rotatable shell model of the active element. Pass or bond by dragging, with the buttons, or with ← and →. Two bonds fill the pair. An occasional prediction question comes before the reveal. The match reveal shows the predicted bond type, then the real compound (formula, ratio, why, and a 3D molecule or lattice). It is honest when a pair has several compounds or none.
- **Chapters** (`/how-it-works`, `/ionic`, `/covalent`, `/metallic`, `/attraction`, `/names`): one story-and-science row per lesson, with interactive models (Lewis transfers, lattice, heat toggle, ΔEN calculator, name builder).
- **Profiles** (`/profile/[symbol]`): the full element card plus the elements it's compatible with.
- **Couples Who Made It** (`/success-stories`): real compounds as relationship stories.
- **Teacher's edition** (`/print`, linked only from the footer's "For the teacher" group): every chapter, stories, sources and the rubric on one printable page, with links to `/sources` and `/rubric`. "Show rubric evidence" lists the anchor for every requirement. Evidence map: `docs/rubric-coverage.md`.

**Print requirement.** `/print` must produce a readable Letter PDF of every chapter, Success Stories, Sources and the rubric, with the user's rubric selections.

**Experience goals.** Playful but credible. The dating framing makes the chemistry stick, and it never gets in the way of the science. No scores on people, no streaks, no artificial urgency.

**Dating first.** It reads as a dating app first; the chemistry is taught through profiles, matches and couples. Real terminology (Octet Rule, Ionic Bonding…) stays visible next to every playful label, so a teacher can find each requirement without playing.
