# Chemistry Match design

One stylesheet: `app/app.css`. Fonts: Bricolage Grotesque (display), Plus Jakarta Sans (text).

## Color
| Token | Use |
|---|---|
| `--brand` #d41b57 | The app: primary buttons, active tab, points |
| `--like` / `--nope` / `--super` | The three action buttons only |
| Family colors (`components/Avatar.tsx`) | Element "photos" and avatars: alkali coral, alkaline earth orange, transition teal, other metals blue, metalloid purple, nonmetal blue, halogen green, noble gray |
| Score tones `.t-perfect … .t-none` | Score pills and meters, one per tier |
All text passes WCAG AA (checked by `scripts/flow.mjs`).

## Element photo
A Bohr-style portrait (`AtomArt`): nucleus with the symbol, one ring per shell, the outer (valence) electrons as dots. It is the subject of every card.

## Layout rules (no overlap at any size)
- The app frame is a 100dvh grid: header, scrolling main, bottom tab bar. The tab bar moves into the header at ≥768px wide and on landscape phones (≤540px tall), with icon-only tabs below 960px.
- The swipe screen is a grid: bar, deck (`minmax(0, 1fr)`), status line, actions. The card fills the deck, so it always fits.
- The deck is a size container. As it gets shorter the card drops tags (<470px), then bio and family chip (<370px), then vibe (<250px). A wide, short deck (landscape) puts the photo beside the text, and the actions move to a column on the right.
- Sheets use `<dialog>`: bottom sheets on phones, centered on larger screens. The close button sits in its own sticky row.
- Touch targets are at least 40px; action buttons scale with `dvh`.

## Motion
Only in answer to input: the card follows the finger 1:1, flies off on release, and the next card scales in. Reduced motion swaps these for fades.
