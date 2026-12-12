import { element, pretty, parseFormula, type Element } from "@/lib/chemistry";
import { chapters } from "@/data/chapters";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HeroDeck, ChapterList } from "./Home";
import { HeroMolecule } from "./Models3D";
export function Formula({ f, spoken }: { f: string; spoken?: string }) {
  return (
    <span aria-label={spoken ?? pretty(f)}>
      {parseFormula(f).map((s, i) =>
        s.startsWith("^") ? (
          <sup key={i}>{s.slice(1).replace("-", "−")}</sup>
        ) : /^\d/.test(s) ? (
          <sub key={i}>{s}</sub>
        ) : (
          <span key={i}>{s}</span>
        ),
      )}
    </span>
  );
}
export function Brand() {
  return (
    <Link className="brand" href="/">
      <svg className="brandmark" viewBox="0 0 40 30" aria-hidden="true">
        <rect x="2" y="2" width="26" height="26" rx="3" className="tile" />
        <text x="15" y="16" className="sym">Cm</text>
        <circle cx="35" cy="10" r="3" className="e" />
        <circle cx="35" cy="20" r="3" className="e" />
      </svg>
      <span>Chemistry Match</span>
    </Link>
  );
}
export function Avatar({ symbol }: { symbol: string }) {
  const e = element(symbol);
  return <span className={"avatar " + e.category}>{symbol}</span>;
}
export function Meter({ e }: { e: Element }) {
  return (
    <div className="meter">
      <small>
        Attraction score <strong>{e.en?.toFixed(2) ?? "No score"}</strong>
      </small>
      {e.en !== null && (
        <span
          className="bar"
          role="meter"
          aria-label={e.name + " electronegativity"}
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={e.en}
        >
          <i style={{ width: (e.en / 4) * 100 + "%" }} />
        </span>
      )}
    </div>
  );
}
const catLabel: Record<string, string> = {
  metal: "Metal",
  nonmetal: "Nonmetal",
  metalloid: "Metalloid",
  "noble-gas": "Noble gas",
};
// Valence electrons sit on the shell Lewis-style: one per side, then pairs.
// Integers only, so SSR and client match.
const SIDES = [
  [120, 18, 1, 0],
  [222, 120, 0, 1],
  [120, 222, 1, 0],
  [18, 120, 0, 1],
];
function spotsFor(n: number) {
  const out: number[][] = [];
  SIDES.forEach(([x, y, dx, dy], i) => {
    const count = n >= 4 + i + 1 ? 2 : n > i ? 1 : 0;
    if (count === 1) out.push([x, y]);
    if (count === 2) out.push([x - dx * 16, y - dy * 16], [x + dx * 16, y + dy * 16]);
  });
  return out;
}
export function Portrait({ e }: { e: Element }) {
  const n = e.category === "noble-gas" ? (e.symbol === "He" ? 2 : 8) : (e.valence ?? 2);
  const spots = e.symbol === "He" ? spotsFor(5).slice(0, 2) : spotsFor(Math.min(n, 8));
  return (
    <svg className="portrait" viewBox="0 0 240 240" aria-hidden="true">
      <circle cx="120" cy="120" r="102" className="pshell" />
      <circle cx="120" cy="120" r="64" className="pcore" />
      <text x="120" y="122" className="psym">
        {e.symbol}
      </text>
      {spots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="11" className="pe" />
      ))}
    </svg>
  );
}
export function ProfileCard({ e }: { e: Element }) {
  return (
    <article className={"profile " + e.category}>
      <header className="profiletop">
        <Portrait e={e} />
        <span className="tile" aria-hidden="true">
          <small>{e.z}</small>
          <b>{e.symbol}</b>
        </span>
        <div>
          <h2>{e.name}</h2>
          <span className="catlabel">
            {catLabel[e.category]}
            {e.category === "noble-gas" && ", not looking"}
          </span>
        </div>
      </header>
      <p className="bio">“{e.bio}”</p>
      <div className="stats">
        <span>
          <b>{e.valence ?? "Varies"}</b>Valence e⁻
        </span>
        <span>
          <b>{e.group}</b>Group
        </span>
        <span>
          <b>{e.period}</b>Period
        </span>
        {e.valence !== null && (
          <div
            className="symbol"
            role="img"
            aria-label={e.name + " with " + e.valence + " valence dots"}
          >
            {e.symbol}
            {["top", "right", "bottom", "left"].map((side, i) => (
              <small key={side} className={side}>
                {(e.valence ?? 0) > i ? "•" : ""}
                {(e.valence ?? 0) > 4 + i ? "•" : ""}
              </small>
            ))}
          </div>
        )}
      </div>
      <Meter e={e} />
      <dl>
        <div>
          <dt>Looking for</dt>
          <dd>{e.looking}</dd>
        </div>
        {e.dealbreaker && (
          <div>
            <dt>Dealbreaker</dt>
            <dd>{e.dealbreaker}</dd>
          </div>
        )}
        <div>
          <dt>Electron configuration</dt>
          <dd>{e.config}</dd>
        </div>
        <div>
          <dt>Common ions</dt>
          <dd>{e.ions}</dd>
        </div>
      </dl>
    </article>
  );
}
export function BondIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.7)} viewBox="0 0 40 28" aria-hidden="true" className="bondicon">
      <circle cx="14" cy="14" r="11" />
      <circle cx="26" cy="14" r="11" />
      <circle cx="20" cy="10" r="2.4" className="e" />
      <circle cx="20" cy="18" r="2.4" className="e" />
    </svg>
  );
}
export function Home() {
  return (
    <>
      <section className="homehero bleed">
        <div className="homecopy">
          <h1>
            <span className="visually-hidden">Chemistry Match: </span>
            Everyone’s just looking for a full shell.
          </h1>
          <p>
            Swipe through element profiles, pair two of them, and see which
            bond they form. Six short chapters explain why.
          </p>
          <div className="controls">
            <Link className="primary" href="/discover">
              <BondIcon /> Start swiping
            </Link>
            <Link className="secondary" href="/how-it-works">
              Read chapter 0 <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="homeplate">
          <HeroMolecule
            fallback={
              <span className="v3big heroformula">
                <Formula f="H2O" spoken="water" />
              </span>
            }
          />
          <p className="platecaption">
            Water: oxygen shares one pair with each of two hydrogens. Drag to turn the 3D model.
          </p>
        </div>
      </section>
      <section className="homedeck">
        <HeroDeck />
        <div className="homedecktext">
          <h2>Every element has a profile</h2>
          <p>
            Valence electrons, group, attraction score and what each one is
            looking for. Sodium wants to give an electron away. Chlorine needs
            exactly one.
          </p>
          <Link className="textlink" href="/discover">
            Meet all of them <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <ChapterList />
    </>
  );
}
