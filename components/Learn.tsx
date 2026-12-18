import Link from "next/link";
import { Atom, BarChart3, Box, ChevronRight, FlaskConical, Heart, Magnet, Network, Zap } from "lucide-react";
import { chapters } from "@/data/chapters";
import { CUTOFFS } from "@/data/cutoffs";
import { element, kinds } from "@/lib/chemistry";
import { ElectronDiagram } from "./ElectronDiagram";
import { sources } from "./Reference";
import theme from "./Home.module.css";
import styles from "./Learn.module.css";

const { nonpolarMax, polarMax } = CUTOFFS;
const topics = [
  { chapter: 0, Icon: Atom, symbols: ["Na", "Ne"], lesson: "o3", points: ["Many main-group atoms are stable with eight valence electrons.", "Hydrogen and helium fill their first shell with two.", "Noble gases already have full outer shells."] },
  { chapter: 1, Icon: Magnet, symbols: ["Na", "Cl"], lesson: "i2-nacl", points: ["Sodium loses an electron and chlorine gains one.", "Oppositely charged ions attract.", "In solid salt, the ions form an extended lattice."] },
  { chapter: 2, Icon: Network, symbols: ["H", "O"], lesson: "c2-h2o", points: ["Covalent bonds share electron pairs.", "Each O–H bond in water shares one pair.", "Water has a bent shape."] },
  { chapter: 4, Icon: Zap, symbols: ["H", "Cl"], lesson: "e3", points: [`ΔEN up to ${nonpolarMax}: roughly even sharing.`, `Above ${nonpolarMax} through ${polarMax}: uneven sharing.`, `Above ${polarMax}: greater ionic character in this guide.`] },
  { chapter: 3, Icon: Box, symbols: ["Cu"], lesson: "m1", points: ["Metal cations sit in a lattice.", "Delocalized valence electrons move through it.", "Mobile electrons help metals conduct electricity."] },
  { chapter: 5, Icon: FlaskConical, symbols: ["Mg", "Cl"], lesson: "n1", points: ["Ionic formulas balance charge: Mg²⁺ needs two Cl⁻.", "Name the cation first, then the anion.", "Molecular prefixes give atom counts, as in carbon dioxide."] },
];

function Diagram({ chapter }: { chapter: number }) {
  if (chapter === 0) return <ElectronDiagram element={element("Ne")} className={styles.diagram} />;
  const labels = ["", "Sodium and chloride ions", "Bent water molecule", "Metal cations and delocalized electrons", "Hydrogen chloride with partial charges", "One magnesium ion and two chloride ions"];
  return (
    <svg viewBox="0 0 140 125" className={styles.diagram} role="img" aria-label={labels[chapter]}>
      {chapter === 3 ? (
        <>
          <path d="M32 42h65v58H32z M53 23h65v58H53z M32 42l21-19 M97 42l21-19 M97 100l21-19 M32 100l21-19" fill="none" stroke="#935032" />
          {[[32,42],[97,42],[97,100],[32,100],[53,23],[118,23],[118,81],[53,81]].map(([x,y]) => <circle key={x + ":" + y} cx={x} cy={y} r="9" fill="#a95c31" />)}
          {[[57,51],[78,51],[69,68],[89,78],[59,91],[84,31]].map(([x,y]) => <circle key={x + ":" + y} cx={x} cy={y} r="3" fill="#8a173c" />)}
        </>
      ) : (
        <>
          {chapter === 2 && <path d="M30 88L70 52l40 36" fill="none" stroke="#a36a76" strokeWidth="6" />}
          {chapter === 4 && <path d="M40 65h60" stroke="#a36a76" strokeWidth="6" />}
          {(chapter === 1 ? [[36,65,"Na⁺"],[104,65,"Cl⁻"]] :
            chapter === 2 ? [[30,88,"H"],[70,52,"O"],[110,88,"H"]] :
            chapter === 4 ? [[35,65,"H"],[104,65,"Cl"]] :
            [[24,76,"Cl⁻"],[70,46,"Mg²⁺"],[116,76,"Cl⁻"]]).map(([x,y,text]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={chapter === 1 ? 28 : 21} fill={String(text).startsWith("Cl") ? "#246646" : "#943251"} />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill="white" fontSize="16" fontWeight="700">{text}</text>
            </g>
          ))}
          {chapter === 4 && <><text x="24" y="32" fill="#851738">δ+</text><text x="93" y="32" fill="#246646">δ−</text></>}
        </>
      )}
    </svg>
  );
}

export function Learn() {
  return (
    <div className={`${theme.theme} ${styles.page}`}>
      <div className={styles.inner}>
        <header className={styles.hero}>
          <span>Learn the chemistry</span>
          <h1>How Dating Works Here</h1>
          <p>A quick guide to how elements bond and form compounds.</p>
          <svg className={styles.orbit} viewBox="0 0 300 180" aria-hidden="true">
            <path d="M150 162 C128 144 49 93 52 45 C55 6 109 2 150 43 C188 1 246 6 248 44 C251 92 175 145 150 162Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="151" cy="91" rx="126" ry="24" transform="rotate(-24 151 91)" fill="none" stroke="currentColor" opacity=".55" />
            <circle cx="52" cy="46" r="7" fill="currentColor" /><circle cx="259" cy="43" r="7" fill="currentColor" />
            <Heart x="126" y="62" width="48" height="48" fill="currentColor" stroke="none" />
          </svg>
        </header>
        <div className={styles.grid}>
          {topics.map(({chapter, Icon, symbols, lesson, points}) => {
            const topic = chapters[chapter];
            return (
              <article className={styles.lesson} key={topic.slug}>
                <header><Icon aria-hidden="true" /><div><h2>{topic.title}</h2><p>{topic.formal}</p></div></header>
                <div className={styles.lessonBody}>
                  <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
                  <Diagram chapter={chapter} />
                </div>
                <Link className={styles.try} href={`/${topic.slug}/#${lesson}`}>
                  <span aria-hidden="true">{symbols.map(symbol => <b key={symbol}>{symbol}</b>)}</span>
                  Try {symbols.join(" + ")} <ChevronRight aria-hidden="true" size={18} />
                </Link>
              </article>
            );
          })}
        </div>
        <section className={styles.scoring} aria-labelledby="learn-scoring">
          <h2 id="learn-scoring"><BarChart3 aria-hidden="true" /> How Bond Results Work</h2>
          <dl>
            <div><dt>ΔEN ≤ {nonpolarMax}</dt><dd>{kinds["nonpolar-covalent"]}</dd></div>
            <div><dt>{nonpolarMax} &lt; ΔEN ≤ {polarMax}</dt><dd>{kinds["polar-covalent"]}</dd></div>
            <div><dt>ΔEN &gt; {polarMax}</dt><dd>{kinds.ionic}</dd></div>
          </dl>
          <p>These thresholds are approximate guidelines. The app also accounts for metal–metal bonds, metal–nonmetal pairs and noble gases.</p>
        </section>
        <details className={styles.sources}>
          <summary>Sources</summary>
          <ul>{sources.map(([title, info, url]) => (
            <li key={title + info}>{url ? <a href={url}>{title}</a> : <cite>{title}</cite>} {info}</li>
          ))}</ul>
          <Link href="/sources/">View full references</Link>
        </details>
      </div>
    </div>
  );
}
