"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { Heart, X, ArrowRight } from "lucide-react";
import { elements } from "@/data/elements";
import { classifyBond, appBond, element, kinds } from "@/lib/chemistry";
import { CUTOFFS } from "@/data/cutoffs";
import { Avatar, ProfileCard, BondIcon, Formula } from "./Identity";
const unsub = (f: string) => f.replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080));
import { Rings, type RingKind } from "./Valence";
import { Viewer3D } from "./Viewer3D";
import { outcome } from "@/lib/pairs";
function SwipeCard({
  e,
  onPick,
}: {
  e: (typeof elements)[number];
  onPick: (keep: boolean) => void;
}) {
  const x = useMotionValue(0),
    rotate = useTransform(x, [-240, 240], [-12, 12]),
    bond = useTransform(x, [30, 110], [0, 1]),
    pass = useTransform(x, [-110, -30], [1, 0]);
  return (
    <motion.div
      className="swipecard"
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
      <ProfileCard e={e} />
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
  const [filter, setFilter] = useState("all"),
    [index, indexTo] = useState(0),
    [tray, setTray] = useState<string[]>([]),
    [round, setRound] = useState(0),
    [dir, setDir] = useState(1),
    [matches, setMatches] = useState(0),
    [guess, setGuess] = useState<string | null>(null);
  const reduced = useReducedMotion(),
    deck = elements.filter((e) => filter === "all" || e.category === filter),
    e = deck[(index + round) % deck.length],
    upNext = deck[(index + round + 1) % deck.length],
    done = index >= deck.length,
    result =
      tray.length === 2
        ? appBond(element(tray[0]), element(tray[1]))
        : null;
  function pick(keep: boolean) {
    if (result || done) return;
    setDir(keep ? 1 : -1);
    if (keep) {
      setTray([...tray, e.symbol]);
      if (tray.length === 1) setGuess(null);
    }
    indexTo(index + 1);
  }
  function reset() {
    indexTo(0);
    setRound((r) => (r + 1) % deck.length);
    setTray([]);
    setMatches((m) => m + 1);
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
  return (
    <div className={"discoverstage bleed" + (result ? " matched" : "")}>
      <div className="discovergrid">
        <div className="discoverside">
          <div className="discoverhead">
            <h1>Who bonds with whom?</h1>
            <p>
              Bond with two profiles to fill your pair, then see what they
              form. Drag the card, use the buttons, or press ← and → on the
              deck.
            </p>
          </div>
          <aside className={"tray pair" + (result ? " k-" + result.kind : "") + (tray.length ? " n" + tray.length : "")} aria-label="Your pair">
            <h2>Your pair</h2>
            <div className="pairrings" aria-hidden="true">
              {[0, 1].map((i) => (
                <span
                  key={i}
                  className={"pairring " + (tray[i] ? "filled " + element(tray[i]).category : "")}
                >
                  {tray[i] ?? "?"}
                </span>
              ))}
            </div>
            <div className="slots">
              {[0, 1].map((i) =>
                tray[i] ? (
                  <motion.span
                    key={tray[i] + i}
                    className="slot filled"
                    initial={reduced ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", duration: 0.4, bounce: 0.25 }}
                  >
                    <Avatar symbol={tray[i]} />
                    {element(tray[i]).name}
                  </motion.span>
                ) : (
                  <span className="slot" key={"empty" + i}>
                    {i === 0 ? "First element" : "Second element"}
                  </span>
                ),
              )}
            </div>
            <p aria-live="polite">
              {result
                ? kinds[result.kind]
                : tray.length
                  ? "One more bond to complete the pair."
                  : "Bond with two elements to see what they form."}
            </p>
            {tray.length > 0 && !result && (
              <button className="textbutton" onClick={() => setTray([])}>
                Clear pair
              </button>
            )}
          </aside>
          {!result && !done && <BondPreview first={tray[0]} card={e.symbol} />}
        </div>
        <section aria-label="Element deck" className="deckcol">
          <div className="segmented" role="group" aria-label="Filter by category">
            {filters.map(([f, label]) => (
              <button
                aria-pressed={f === filter}
                key={f}
                onClick={() => {
                  setFilter(f);
                  indexTo(0);
                  setRound(0);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            ref={board}
            className="deck"
            tabIndex={0}
            aria-label="Element deck. Left arrow to pass, right arrow to bond, Enter for full profile."
            onKeyDown={(ev) => {
              if (ev.target !== ev.currentTarget || done || result) return;
              if (["ArrowLeft", "ArrowRight", "Enter"].includes(ev.key))
                ev.preventDefault();
              if (ev.key === "ArrowLeft") pick(false);
              if (ev.key === "ArrowRight") pick(true);
              if (ev.key === "Enter") location.href = "/profile/" + e.symbol;
            }}
          >
            {askFirst && result ? (
              <Predict tray={tray} onGuess={setGuess} />
            ) : result ? (
              <MatchReveal
                guess={guess}
                tray={tray}
                result={result}
                href={href}
                reduced={!!reduced}
                onReset={reset}
              />
            ) : done ? (
              <article className="match">
                <h2>That’s everyone in this filter</h2>
                <p>Shuffle the deck or try another category.</p>
                <button
                  className="primary"
                  onClick={() => {
                    indexTo(0);
                    setRound(round + 1);
                  }}
                >
                  Shuffle the deck
                </button>
              </article>
            ) : (
              <>
                <div className="stack">
                  <div className="peek deep" aria-hidden="true" />
                  {upNext && upNext !== e && (
                    <div className="peek" aria-hidden="true">
                      <ProfileCard e={upNext} />
                    </div>
                  )}
                  <AnimatePresence initial={false} custom={dir}>
                    <motion.div
                      key={e.symbol + index}
                      className="cardlayer"
                      custom={dir}
                      initial={reduced ? false : { scale: 0.96, y: 10, opacity: 0.6 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      exit={
                        reduced
                          ? { opacity: 0 }
                          : { x: dir * 560, rotate: dir * 18, opacity: 0 }
                      }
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
                <div className="deckbuttons">
                  <button
                    className="round pass"
                    aria-label={"Pass on " + e.name}
                    onClick={() => pick(false)}
                  >
                    <X size={26} />
                  </button>
                  <Link className="secondary deckprofile" href={"/profile/" + e.symbol}>
                    Full profile
                  </Link>
                  <button
                    className="round bond"
                    aria-label={"Bond with " + e.name}
                    onClick={() => pick(true)}
                  >
                    <BondIcon size={30} />
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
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
function MatchReveal({
  tray,
  result,
  href,
  reduced,
  onReset,
  guess,
}: {
  guess: string | null;
  tray: string[];
  result: ReturnType<typeof classifyBond>;
  href: string;
  reduced: boolean;
  onReset: () => void;
}) {
  const headline =
    result.kind === "not-looking"
      ? "Not looking right now"
      : result.kind === "metallic"
        ? "Group house match"
        : "It’s a match";
  const spring = { type: "spring" as const, duration: 0.6, bounce: 0.3 };
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);
  const o = outcome(tray[0], tray[1], result.kind),
    hasModel = !!o.model && o.status === "example";
  const [morph, setMorph] = useState(reduced);
  useEffect(() => {
    if (!hasModel || reduced) return;
    const t = setTimeout(() => setMorph(true), 1300);
    return () => clearTimeout(t);
  }, [hasModel, reduced]);
  return (
    <article className={"match takeover " + result.kind + (hasModel ? " hasmodel" : "")}>
      {hasModel && morph ? (
        <motion.div
          className="matchmodel"
          initial={reduced ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.7, bounce: 0.2 }}
        >
          <Viewer3D
            key={o.model!.id}
            model={o.model!}
            styles={o.model!.kind === "molecule"}
            className="onstage"
            label={"3D model of " + (o.formula ?? "the compound")}
            pickHint={o.model!.kind === "lattice" && !o.model!.sea ? "Tap an ion to highlight its nearest neighbors." : undefined}
            fallback={o.formula ? <span className="v3big"><Formula f={unsub(o.formula)} /></span> : null}
          />
        </motion.div>
      ) : (
      <div className={"matchrings k-" + result.kind} aria-hidden="true">
        <motion.span
          className={"mring " + element(tray[0]).category}
          initial={reduced ? false : { x: -160, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={spring}
        >
          {tray[0]}
        </motion.span>
        <motion.span
          className={"mring " + element(tray[1]).category}
          initial={reduced ? false : { x: 160, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={spring}
        >
          {tray[1]}
        </motion.span>
        <span className="bondzone" aria-hidden="true">
          {result.kind === "ionic" && (
            <motion.i
              className="e"
              initial={reduced ? false : { x: -90, scale: 0 }}
              animate={{ x: 90, scale: 1 }}
              transition={{ duration: 0.8, delay: reduced ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
            />
          )}
          {result.kind.includes("covalent") &&
            [0, 1].map((k) => (
              <motion.i
                key={k}
                className="e"
                initial={reduced ? false : { y: k ? 60 : -60, scale: 0 }}
                animate={{ y: k ? 18 : -18, scale: 1 }}
                transition={{ ...spring, delay: reduced ? 0 : 0.4 }}
              />
            ))}
          {result.kind === "metallic" &&
            [0, 1, 2, 3, 4].map((k) => (
              <motion.i
                key={k}
                className="e sea"
                initial={reduced ? false : { scale: 0 }}
                animate={{ scale: 1, x: (k - 2) * 34, y: k % 2 ? 22 : -22 }}
                transition={{ ...spring, delay: reduced ? 0 : 0.3 + k * 0.06 }}
              />
            ))}
        </span>
      </div>
      )}
      <div className="matchcopy">
      <h2 ref={heading} tabIndex={-1}>{headline}</h2>
      <p className="bondstamp" aria-hidden="true">{kinds[result.kind]}</p>
      <p className="matchkind">
        {element(tray[0]).name} + {element(tray[1]).name}: {kinds[result.kind]}
        {result.deltaEN !== null && <> · ΔEN {result.deltaEN.toFixed(2)}</>}
      </p>
      {guess && guess !== "skip" && (
        <p className={"verdict " + (guess === family(result.kind) ? "right" : "wrong")}>
          {guess === family(result.kind)
            ? "Your prediction was right."
            : "Not this time: you predicted " + guessKinds.find(([k]) => k === guess)![1].toLowerCase() + "."}
        </p>
      )}
      <p>
        {result.kind === "ionic"
          ? "One atom gives up electrons and the other takes them. The bond itself is the attraction between the ions that result."
          : result.kind.includes("covalent")
            ? "They share pairs of electrons between their nuclei" + (result.kind === "polar-covalent" ? ", pulled toward " + element(result.partialNegative ?? tray[1]).name + "." : " almost evenly.")
            : result.kind === "metallic"
              ? "Both metals give their valence electrons to a shared sea."
              : "The noble gas already has a full outer shell."}
      </p>
      {result.grayZone && (
        <p className="note">
          Borderline: ΔEN alone would say polar covalent, but a metal with a nonmetal usually forms an ionic solid. The cutoffs are approximate.
        </p>
      )}
      <div className="matchactions">
        <Link className="primary" href={href}>
          See how this bond works
        </Link>
        <button
          className="textbutton"
          onClick={() => {
            onReset();
            requestAnimationFrame(() => document.querySelector<HTMLElement>(".deck")?.focus());
          }}
        >
          Keep swiping
        </button>
      </div>
      </div>
      <Outcome o={o} />
    </article>
  );
}
function Outcome({ o }: { o: ReturnType<typeof outcome> }) {
  return (
    <section className={"outcome " + o.status} aria-label="What they make">
      <h3>
        {o.status === "none"
          ? "No compound"
          : o.status === "several"
            ? "More than one way this can go"
            : "What they make"}
      </h3>
      {o.formula && (
        <p className="outformula">
          <span className="outbig">
            <Formula f={unsub(o.formula)} />
          </span>{" "}
          {o.name}
        </p>
      )}
      <div className="outtext">
        {o.ratio && <p className="outratio">Ratio {o.ratio}</p>}
        <p>{o.why}</p>
        {o.others && <p className="outothers">{o.others}</p>}
      </div>
    </section>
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
