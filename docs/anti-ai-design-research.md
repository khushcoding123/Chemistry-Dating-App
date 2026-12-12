# What makes a site look AI-generated, and what this site does instead

## Sources researched
| Source | URL | Takeaway |
|---|---|---|
| NN/g, AI prototyping tools evaluation | https://nngroup.com/articles/ai-prototyping/ | Without a specific visual brief, tools converge on the same sans-serif, minimal, "flat and interchangeable" look. Specificity of direction is the cure. |
| NN/g, testing AI methodology | https://www.nngroup.com/articles/testing-ai-methodology | AI output was heuristically evaluated against NN/g designers' work. Polish is not quality. |
| Built In, "AI makes bad design look good enough" | https://builtin.com/articles/ai-design-slop-era | Polished but emotionally empty: competent surface, no point of view. |
| UX Collective, "How to de-slopify your designs" | https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9 | Practical removals: decoration without purpose, identical sections |
| DEV, "Why every AI-built website looks the same: blame Tailwind's indigo-500" | https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p | Purple and indigo came from framework defaults in training data. The "average of the web" is what comes out. |
| DEV, "Why AI-generated UIs are all the same color" | https://dev.to/kenimo49/why-ai-generated-uis-are-all-the-same-color-and-the-data-to-prove-it-12oe | Color convergence. Training data feeding on its own output makes it worse. |
| DEV, "How to fix the AI-generated look in your frontend" | https://dev.to/alanwest/how-to-fix-the-ai-generated-look-in-your-frontend-1ahh | Define type scale, spacing and radius *before* building |
| Laith0003 ux-skill wiki, AI-slop detection and ban list | https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list | Inter display, purple gradients, rounded cards with one thick colored side, everything centered |
| noqta.tn, overused AI UI patterns 2026 | https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026 | The side-stripe card is "the most recognizable signature" |
| Creative Bloq, "Everything looks the same. Now what?" | https://www.creativebloq.com/ai/everything-looks-the-same-now-what | Distinctiveness comes from a point of view, not effects |
| superdesign.dev, why AI design looks generic | https://superdesign.dev/blog/why-ai-design-looks-generic | Models output the median design |
| pixelslop AI slop pattern catalog | https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md | A catalog of tells, used as a checklist |
| Distill, "Communicating with interactive articles" | https://distill.pub/2020/communicating-with-interactive-articles/ | Interactive articles work when the interaction *is* the explanation |
| Flourish, scrollytelling examples; ONS "How we build scrollytelling" | https://flourish.studio/blog/scrollytelling-examples/ , https://digitalblog.ons.gov.uk/2021/06/02/how-we-build-scrollytelling-articles | The Pudding / NYT pattern: the visual stays pinned while the text steps. Reader controls pace, author controls sequence. |
| impeccable `craft-floor.md`, `critique-rubric.md` | github.com/pbakaus/impeccable (`.agent/skills/impeccable/reference/`) | Hard refusals: eyebrow above heading, side bar on a rounded box, card grids as structure, gradient text, glass, hard offset shadows, unicode glyphs as icons, monospace costume |
| taste-skill `SKILL.md`, `layout-v4.md`, `diagrams.md` | github.com/Leonxlnx/taste-skill | Equal edges, a grid, sections separated by ground change or space rather than hairlines everywhere. No caption-explainers. Real subject at true size. |
| emilkowalski `gestures/SKILL.md`, `choreograph/SKILL.md` | github.com/emilkowalski/skills | 1:1 tracking with motion values and no React state per move. Release with a velocity-seeded spring. Dismiss on distance or velocity. Gate hover behind `(hover: hover)`. |
| humbleteam `references/review-rubric.md` | github.com/humbleteam/design-review | Score bands, at most 6 issues, cite Nielsen and WCAG 2.2 SC numbers |

Limitations: Awwwards, SiteInspire, Godly, Land-book, Mobbin and Page Flows are image galleries behind dynamic or paywalled UIs. I didn't browse them in this session. The principles above come from the written sources and the skill references. Their claims about *causes* (Tailwind indigo, feedback loops) are commentary, not controlled research.

## Findings
1. AI design is the **median** of its training data. Defaults appear wherever the brief leaves an axis free.
2. The strongest tells are **structural**, not cosmetic: identical section skeletons, card grids standing in for content, a label above every heading, a box around everything.
3. Polish is not identity. A well-tuned template still reads as a template when nothing on screen could only belong to *this* subject.
4. Interactive explainers succeed by making the **model the centerpiece** and pinning it while the text steps.

## Patterns, and what this site does instead
| Pattern | Seen in this project (v1/v2) | Professional alternative used |
|---|---|---|
| Purple/indigo gradient hero | v1 lavender hero | Flame-test palette. Color encodes element family. |
| Eyebrow label above headings | "THE FIELD GUIDE", "THE SCIENCE", v2 kicker, v3 "I1" codes | Removed. Rubric IDs moved to the margin beside the heading (≥1024 px). |
| One thick side stripe on a box | `.claim` border-left, nav current-item bar | Claims became a ruled list with a small tone mark. Nav uses tint and weight. |
| Same card grid as page structure | Six pastel chapter cards, six Success Story cards | A numbered chapter journey (the chapters really are a sequence). Editorial story rows with giant formulas. |
| Box around every page head | v1 bordered heads | Type on paper. Each chapter has its own hero with a giant motif glyph. |
| Fake device chrome | "10:00 ▮▮" status bars, back chevron and heart | Plain app sheet with a text header. The dating metaphor stays, the fake device goes. |
| Unicode glyphs / sparkles as icons | ✨ icon and "◎" on the octet onboarding | Neon shell diagram (2 + 8 electrons): a real scientific drawing |
| Identical repeated sections | Every lesson: box, box, box | Two compositions by content: a pinned **split** for story beats and a full-width **stage** for interactive models |
| Decorative motion | none at baseline | Motion only answers input: swipe, exit spring, slot fill, bond-specific electron reveal |
| Generic marketing copy | "A love story in five chapters" | Says what you do: "Swipe through element profiles, pair two of them, and see which bond they form." |

## Rules for this site
1. Every color carries meaning: element family, chapter tone, or action.
2. No label sits above a heading. Metadata goes beside or after.
3. No colored side stripe on any box.
4. Pick the composition by job: split for narrative, stage for models, rows for lists, a tally for scoring.
5. No fake device UI.
6. Science drawings are the illustrations: no mascots, sparkles or blobs.
7. Motion only responds to the user, and every motion has a reduced-motion path.
8. One display face (Bricolage Grotesque) carries identity. The body face stays quiet.

## Anti-AI checklist (run before shipping a screen)
- [ ] Could this screen belong to an unrelated SaaS product? If yes, rework it.
- [ ] Any eyebrow, kicker or label above a heading?
- [ ] Any border-left or inset-shadow stripe on a rounded box?
- [ ] More than two same-size cards in a grid? Is a list or table more honest?
- [ ] Does every color map to the token meaning in DESIGN.md?
- [ ] Is there an icon only because "headings get icons"?
- [ ] Does any animation run without user input?
- [ ] Does copy say what happens, in plain words?
- [ ] Is the subject (elements, electrons, bonds) the visual centerpiece?
