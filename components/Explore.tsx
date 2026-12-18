"use client";
import { Suspense, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useReducedMotion,
  useIsPresent,
} from "motion/react";
import { ArrowRight, Atom, ChevronDown, Heart, Star, X } from "lucide-react";
import { elements } from "@/data/elements";
import { classifyBond, appBond, element, kinds } from "@/lib/chemistry";
import { CUTOFFS } from "@/data/cutoffs";
import { ProfileCard } from "./Identity";
import { RoundResults, type RoundCall } from "./RoundResults";
import { MatchCelebration } from "./MatchCelebration";
import { SwipeProfile } from "./SwipeProfile";
import homeStyles from "./Home.module.css";
import swipeStyles from "./Swipe.module.css";
import { Rings, type RingKind } from "./Valence";
function SwipeCard({
  e,
  onPick,
}: {
  e: (typeof elements)[number];
  onPick: (keep: boolean) => void;
}) {
  const present = useIsPresent();
  const x = useMotionValue(0),
    rotate = useTransform(x, [-240, 240], [-12, 12]),
    bond = useTransform(x, [30, 110], [0, 1]),
    pass = useTransform(x, [-110, -30], [1, 0]);
  return (
    <motion.div
      className="swipecard"
      inert={!present}
      drag="x"
      dragSnapToOrigin
      dragElastic={0.6}
      style={{ x, rotate, touchAction: "pan-y" }}
      onDragEnd={(_, info) => {
        const off = info.offset.x,
          v = info.velocity.x;
        if (Math.abs(off) > 120 || Math.abs(v) > 500)
          onPick((Math.abs(off) > 120 ? off : v) > 0);
      }}
    >
      <SwipeProfile element={e} />
      <motion.b className="stamp bond" style={{ opacity: bond }} aria-hidden="true">
        Bond
      </motion.b>
      <motion.b className="stamp pass" style={{ opacity: pass }} aria-hidden="true">
        Pass
      </motion.b>
    </motion.div>
  );
}
const filters: [string, string][] = [
  ["all", "All"],
  ["metal", "Metals"],
  ["nonmetal", "Nonmetals"],
  ["metalloid", "Metalloids"],
  ["noble-gas", "Noble gases"],
];
export function Discover() {
  return (
    <Suspense>
      <DiscoverEntry />
    </Suspense>
  );
}

function DiscoverEntry() {
  const symbol = useSearchParams().get("element");
  const first = elements.find((e) => e.symbol === symbol);
  return <DiscoverDeck key={first?.symbol ?? "all"} first={first} />;
}

function DiscoverDeck({ first }: { first?: (typeof elements)[number] }) {
  const [filter, setFilter] = useState("all"),
    [index, indexTo] = useState(0),
    [tray, setTray] = useState<string[]>(first ? [first.symbol] : []),
    [round, setRound] = useState(first ? elements.indexOf(first) + 1 : 0),
    [dir, setDir] = useState(1),
    [matches, setMatches] = useState(0),
    [bondCount, setBondCount] = useState(0),
    [superLikes, setSuperLikes] = useState(0),
    [guess, setGuess] = useState<string | null>(null),
    [calls, setCalls] = useState<RoundCall[]>([]);
  const reduced = useReducedMotion(),
    deck = elements.filter((e) => filter === "all" || e.category === filter),
    e = deck[(index + round) % deck.length],
    done = index >= deck.length,
    result =
      tray.length === 2
        ? appBond(element(tray[0]), element(tray[1]))
        : null;
  function pick(keep: boolean) {
    if (result || done) return;
    options.current?.removeAttribute("open");
    setDir(keep ? 1 : -1);
    if (tray[0]) {
      setCalls((items) => [...items, { partner: element(tray[0]), candidate: e, kept: keep, bond: appBond(element(tray[0]), e) }]);
    }
    if (keep) {
      setTray([...tray, e.symbol]);
      if (tray.length === 1) setGuess(null);
    }
    indexTo(index + 1);
  }
  function reset() {
    setTray(tray.slice(0, 1));
    setMatches((m) => m + 1);
    if (result && result.kind !== "not-looking") setBondCount((n) => n + 1);
    setGuess(null);
  }
  /** Every third pair (starting with the second) asks for a prediction first. */
  const askFirst = !!result && matches % 3 === 1 && guess === null;
  const href = result
    ? result.kind === "not-looking"
      ? "/how-it-works#o2"
      : result.kind === "metallic"
        ? "/metallic#m1"
        : result.kind === "ionic"
          ? "/ionic#" +
            (tray.includes("Mg") && tray.includes("Cl") ? "i2-mgcl2" : "i1")
          : "/covalent#c1"
    : "";
  const board = useRef<HTMLDivElement>(null);
  const options = useRef<HTMLDetailsElement>(null);
  const partner = tray[0] ? element(tray[0]) : null;

  if (result && askFirst) {
    return (
      <div className={`discoverstage bleed matched ${swipeStyles.reveal}`}>
        <div className="discovergrid">
          <Predict tray={tray} onGuess={setGuess} />
        </div>
      </div>
    );
  }

  if (result) {
    const prediction = guessKinds.find(([kind]) => kind === guess)?.[1];
    return (
      <MatchCelebration
        pair={[element(tray[0]), element(tray[1])]}
        result={result}
        href={href}
        prediction={prediction ? { label: prediction, correct: guess === family(result.kind) } : undefined}
        onKeepSwiping={() => {
          reset();
          requestAnimationFrame(() => board.current?.focus({ preventScroll: true }));
        }}
      />
    );
  }

  if (done) {
    return (
      <RoundResults calls={calls} onPlayAgain={() => {
        indexTo(0);
        setRound((r) => (r + 1) % deck.length);
        setTray(first ? [first.symbol] : []);
        setCalls([]);
        requestAnimationFrame(() => board.current?.focus({ preventScroll: true }));
      }} />
    );
  }

  return (
    <div className={`${homeStyles.theme} ${swipeStyles.stage}`}>
      <h1 className="visually-hidden">Swipe through element profiles</h1>
      <section className={swipeStyles.deckFrame} aria-label="Element deck">
        <div className={swipeStyles.progress}>
          <aside className={swipeStyles.pair} aria-label="Your pair">
            <details ref={options}>
              <summary aria-label={partner ? `You’re ${partner.name}. Deck options` : "Your pair and deck options"}>
                <span className={swipeStyles.partnerIcon} aria-hidden="true">
                  {partner?.symbol ?? <Atom size={21} />}
                </span>
                {partner ? <span>You're <strong>{partner.name}</strong></span> : <strong>Your pair</strong>}
                <ChevronDown className={swipeStyles.chevron} size={16} aria-hidden="true" />
              </summary>
              <div className={swipeStyles.options}>
                <p>{partner ? "Choose a second element to test the bond." : "Bond with two profiles to build your pair."}</p>
                <div className={swipeStyles.filters} role="group" aria-label="Filter by category">
                  {filters.map(([f, label]) => (
                    <button
                      type="button"
                      aria-pressed={f === filter}
                      key={f}
                      onClick={() => {
                        setFilter(f);
                        setCalls([]);
                        indexTo(0);
                        setRound(0);
                        options.current?.removeAttribute("open");
                        board.current?.focus({ preventScroll: true });
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {partner && !done && <BondPreview first={partner.symbol} card={e.symbol} />}
                {partner && <button type="button" onClick={() => setTray([])}>Clear pair</button>}
                {superLikes > 0 && <p>Super likes this session: {superLikes}</p>}
              </div>
            </details>
          </aside>
          <span className={swipeStyles.position} aria-live="polite">
            <span className="visually-hidden">Profile </span>
            {Math.min(index + 1, deck.length)} / {deck.length}
          </span>
          <span className={swipeStyles.matchCount} aria-label={`Session matches: ${bondCount}`}>
            <Heart aria-hidden="true" /> {bondCount}
          </span>
        </div>
        <div
          ref={board}
          className={`deck ${swipeStyles.board}`}
          tabIndex={0}
          aria-label="Element deck. Left arrow to pass, right arrow to bond, Enter for full profile."
          onKeyDown={(ev) => {
            if (ev.target !== ev.currentTarget || done) return;
            if (["ArrowLeft", "ArrowRight", "Enter"].includes(ev.key)) ev.preventDefault();
            if (ev.key === "ArrowLeft") pick(false);
            if (ev.key === "ArrowRight") pick(true);
            if (ev.key === "Enter") location.href = "/profile/" + e.symbol;
          }}
        >
            <>
              <div className="stack">
                <AnimatePresence initial={false} custom={dir}>
                  <motion.div
                    key={e.symbol + index}
                    className="cardlayer"
                    custom={dir}
                    initial={reduced ? false : { scale: 0.96, y: 10, opacity: 0.6 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={reduced ? { opacity: 0 } : { x: dir * 560, rotate: dir * 18, opacity: 0 }}
                    transition={{
                      default: { duration: 0.32, ease: [0.23, 1, 0.32, 1] },
                      x: { type: "spring", stiffness: 240, damping: 30 },
                      rotate: { type: "spring", stiffness: 240, damping: 30 },
                    }}
                  >
                    <SwipeCard e={e} onPick={pick} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className={swipeStyles.actions}>
                <p aria-live="polite">{partner ? `Would ${partner.name} bond with ${e.name}?` : `Would you bond with ${e.name}?`}</p>
                <div className={swipeStyles.controls} role="group" aria-label="Swipe controls">
                  <button type="button" aria-label={`Pass on ${e.name}`} onClick={() => pick(false)}>
                    <X aria-hidden="true" />
                  </button>
                  <button type="button" aria-label={`Super like ${e.name}`} onClick={() => {
                    setSuperLikes((n) => n + 1);
                    pick(true);
                  }}>
                    <Star aria-hidden="true" />
                  </button>
                  <button type="button" aria-label={`Bond with ${e.name}`} onClick={() => pick(true)}>
                    <Heart aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
        </div>
      </section>
    </div>
  );
}
/** Live preview: what bonding the current card would form with the first pick. */
function BondPreview({ first, card }: { first?: string; card: string }) {
  const c = element(card);
  if (!first || first === card) return null;
  const f = element(first),
    r = appBond(f, c),
    d = r.deltaEN ?? 0,
    pct = Math.min(100, (d / 3.3) * 100);
  return (
    <div className="preview">
      <h2>
        {f.symbol} + {c.symbol}?
      </h2>
      {r.deltaEN === null ? (
        <p>{r.kind === "metallic" ? "Two metals: they would share an electron sea." : "A noble gas: already full, no match."}</p>
      ) : (
        <>
          <div className="enmeter" role="img" aria-label={"Electronegativity difference " + d.toFixed(2)}>
            <i style={{ width: pct + "%" }} />
            <span style={{ left: (0.4 / 3.3) * 100 + "%" }} />
            <span style={{ left: (1.7 / 3.3) * 100 + "%" }} />
          </div>
          <p className="enscale" aria-hidden="true">
            <span>share evenly</span>
            <span>share unevenly</span>
            <span>transfer</span>
          </p>
          <p>
            ΔEN {d.toFixed(2)}: likely <b>{kinds[r.kind].toLowerCase()}</b>
            {r.grayZone ? " (metal + nonmetal, borderline by ΔEN)" : ""}. Bond to find out.
          </p>
        </>
      )}
    </div>
  );
}
const guessKinds: [string, string][] = [
  ["ionic", "Transfer (ionic)"],
  ["covalent", "Share (covalent)"],
  ["metallic", "Electron sea (metallic)"],
  ["not-looking", "No bond"],
];
const family = (k: string) => (k.includes("covalent") ? "covalent" : k);
function Predict({ tray, onGuess }: { tray: string[]; onGuess: (g: string) => void }) {
  const [a, b] = tray.map(element);
  return (
    <article className="match predict">
      <p className="predictkicker">Before the reveal</p>
      <h2>
        {a.name} and {b.name}. What happens to their electrons?
      </h2>
      <div className="faceoff" aria-label="Attraction scores">
        {[a, b].map((x) => (
          <div key={x.symbol} className={"faceatom " + x.category}>
            <span className="facesym">{x.symbol}</span>
            <span>
              <b>{x.name}</b>
              <small>
                {x.valence} valence e⁻ · attraction {x.en ?? "none"}
              </small>
            </span>
          </div>
        ))}
      </div>
      <div className="predictchoices">
        {guessKinds.map(([k, t]) => (
          <button key={k} className="choice" onClick={() => onGuess(k)}>
            {t}
          </button>
        ))}
      </div>
      <button className="textbutton" onClick={() => onGuess("skip")}>
        Skip to the reveal
      </button>
    </article>
  );
}
export function Calculator() {
  const [a, A] = useState("H"),
    [b, B] = useState("Cl"),
    one = element(a),
    two = element(b),
    r = appBond(one, two);
  return (
    <section className="panel calculator">
      <h3>Compatibility calculator</h3>
      <div className="controls">
        {[
          ["H", "H"],
          ["H", "Cl"],
          ["O", "H"],
          ["Na", "Cl"],
          ["Mg", "Cl"],
          ["Cu", "Cu"],
        ].map(([x, y]) => (
          <button
            key={x + y}
            onClick={() => {
              A(x);
              B(y);
            }}
          >
            {x}–{y}
          </button>
        ))}
      </div>
      <div className="pickers">
        {(
          [
            [a, A],
            [b, B],
          ] as const
        ).map(([s, set], i) => (
          <label key={i}>
            Element {i + 1}
            <select value={s} onChange={(e) => set(e.target.value)}>
              {elements.map((e) => (
                <option key={e.symbol} value={e.symbol}>
                  {e.name} ({e.symbol})
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="readout" aria-live="polite">
        <small>Predicted bond</small>
        <h3>{kinds[r.kind]}</h3>
        {r.deltaEN !== null ? (
          <>
            <p>
              ΔEN = |{one.en!.toFixed(2)} − {two.en!.toFixed(2)}| ={" "}
              <b>{r.deltaEN.toFixed(2)}</b>
            </p>
            <div className="scale">
              <i style={{ left: r.deltaEN * 25 + "%" }} />
            </div>
            <small>
              0–{CUTOFFS.nonpolarMax} nonpolar · up to {CUTOFFS.polarMax} polar
              · above {CUTOFFS.polarMax} ionic
            </small>
            {r.partialNegative && (
              <p className="dipole">
                {r.partialPositive} δ+ ⟼ δ− {r.partialNegative}
              </p>
            )}
            {r.grayZone && (
              <p>
                Gray zone · Metal + nonmetal typically forms an ionic compound
                despite this ΔEN estimate.
              </p>
            )}
          </>
        ) : (
          <p>
            {r.kind === "metallic"
              ? "Two metals share delocalized electrons."
              : "A noble gas has a full outer shell."}
          </p>
        )}
      </div>
      <small>{CUTOFFS.source}</small>
    </section>
  );
}
const periods = [
  "H:2.20::::::: He",
  "Li:.98 Be:1.57 B:2.04 C:2.55 N:3.04 O:3.44 F:3.98 Ne",
  "Na:.93 Mg:1.31 Al:1.61 Si:1.90 P:2.19 S:2.58 Cl:3.16 Ar",
  "K:.82 Ca:1.00 Ga:1.81 Ge:2.01 As:2.18 Se:2.55 Br:2.96 Kr:3.00",
  "Rb:.82 Sr:.95 In:1.78 Sn:1.96 Sb:2.05 Te:2.10 I:2.66 Xe:2.60",
];
const others: Record<string, string> = {
  He: "Helium",
  Li: "Lithium",
  Be: "Beryllium",
  Si: "Silicon",
  Ga: "Gallium",
  Ge: "Germanium",
  As: "Arsenic",
  Se: "Selenium",
  Br: "Bromine",
  Kr: "Krypton",
  Rb: "Rubidium",
  Sr: "Strontium",
  In: "Indium",
  Sn: "Tin",
  Sb: "Antimony",
  Te: "Tellurium",
  I: "Iodine",
  Xe: "Xenon",
};
export function Heatmap() {
  const [s, S] = useState("F:3.98");
  const [sym, value] = s.split(":"),
    el = elements.find((e) => e.symbol === sym);
  return (
    <section className="panel">
      <h3>Periodic attraction map</h3>
      <p>→ Generally increases across · ↓ Generally decreases down</p>
      <div className="tablewrap">
        <table className="heat">
          <caption>Main-group elements · Pauling scale</caption>
          <thead>
            <tr>
              <th scope="col">Period</th>
              {[1, 2, 13, 14, 15, 16, 17, 18].map((n) => (
                <th scope="col" key={n}>
                  {n}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {periods.map((row, i) => (
              <tr key={i}>
                <th scope="row">{i + 1}</th>
                {(i === 0
                  ? ["H:2.20", "", "", "", "", "", "", "He"]
                  : row.split(" ")
                ).map((entry, j) => {
                  const [symbol, v] = entry.split(":"),
                    dark = Number(v) >= 2.5;
                  return (
                    <td key={j}>
                      {symbol && (
                        <button
                          onMouseEnter={() => S(entry)}
                          onFocus={() => S(entry)}
                          onClick={() => S(entry)}
                          style={{
                            background: !v
                              ? "#e7e8ec"
                              : dark
                                ? "hsl(263 48% " +
                                  (44 - (Number(v) - 2.5) * 9) +
                                  "%)"
                                : "hsl(263 65% " +
                                  (96 - (Number(v) - 0.8) * 10) +
                                  "%)",
                            color: dark ? "white" : "#261d38",
                          }}
                        >
                          {symbol}
                          <small>{v ? Number(v).toFixed(2) : "—"}</small>
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <b>{el?.name ?? others[sym]}</b> · {value ?? "No usual Pauling score"}{" "}
        {el && <Link href={"/profile/" + sym}>View profile</Link>}
      </p>
      <small>
        Kr and Xe have reported values from rare compounds. Fluorine has the
        highest score.
      </small>
    </section>
  );
}
export function ProfileDetail({ sym }: { sym: string }) {
  const e = element(sym);
  const groups = Object.entries(kinds).map(([key, label]) => ({
    key,
    label,
    list: elements.filter(
      (f) =>
        f !== e &&
        appBond(e, f).kind === key &&
        // metal + metalloid pairs (e.g. Na + B) aren't classic couples; leave them out
        !([e.category, f.category].includes("metal") && [e.category, f.category].includes("metalloid")),
    ),
  }));
  const ringOf: Record<string, RingKind> = {
    ionic: "ionic",
    "polar-covalent": "polar",
    "nonpolar-covalent": "covalent",
    metallic: "metallic",
    "not-looking": "octet",
  };
  return (
    <div className={"profilestage bleed " + e.category}>
      <h1 className="visually-hidden">{e.name}</h1>
      <div className="profileplate">
        <ProfileCard e={e} />
      </div>
      <section className="profilematches" aria-labelledby="matches-title">
        <h2 id="matches-title">Who {e.name} bonds with</h2>
        <p className="matchrule">
          Grouped by the same rule as Discover and the calculator: ΔEN cutoffs of 0.4 and 1.7, except that a metal with a nonmetal counts as ionic.
        </p>
        {groups
          .filter((g) => g.list.length)
          .map((g) => (
            <div key={g.label} className="matchgroup">
              <Rings kind={ringOf[g.key]} className="groupicon" />
              <div>
                <h3>{g.label}</h3>
                <div className={"compat " + g.key}>
                  {g.list.map((f) => (
                    <Link key={f.symbol} href={"/profile/" + f.symbol}>
                      {f.symbol}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        <p className="appears">
          <b>Appears in</b> {e.examples}.{" "}
          <Link className="textlink" href="/success-stories">
            Success stories
          </Link>
        </p>
        <Link
          className="textlink"
          href={
            "/" +
            (e.category === "noble-gas"
              ? "how-it-works"
              : e.category === "metal"
                ? "ionic"
                : "covalent")
          }
        >
          Explore the chapter <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
