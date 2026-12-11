"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Heart, X, ArrowRight } from "lucide-react";
import { elements } from "@/data/elements";
import { classifyBond, element, kinds } from "@/lib/chemistry";
import { CUTOFFS } from "@/data/cutoffs";
import { Avatar, ProfileCard } from "./Identity";
export function Discover() {
  const [filter, setFilter] = useState("all"),
    [index, indexTo] = useState(0),
    [tray, setTray] = useState<string[]>([]),
    [round, setRound] = useState(0),
    [stamp, setStamp] = useState("");
  const reduced = useReducedMotion(),
    deck = elements.filter((e) => filter === "all" || e.category === filter),
    e = deck[(index + round) % deck.length],
    done = index >= deck.length,
    result =
      tray.length === 2
        ? classifyBond(element(tray[0]), element(tray[1]))
        : null;
  function pick(keep: boolean) {
    if (result || done) return;
    if (keep) setTray([...tray, e.symbol]);
    indexTo(index + 1);
    setStamp("");
  }
  function reset() {
    indexTo(0);
    setRound((r) => (r + 1) % deck.length);
    setTray([]);
  }
  const board = useRef<HTMLDivElement>(null);
  return (
    <>
      <div className="pagehead">
        <small className="eyebrow">ELEMENT PROFILES</small>
        <h1>Discover elements</h1>
        <p>
          Choose two profiles for your lab tray. Compare their electrons and
          predict a bond.
        </p>
      </div>
      <div className="discovergrid">
        <section>
          <div className="controls">
            {["all", "metal", "nonmetal", "metalloid", "noble-gas"].map((f) => (
              <button
                aria-pressed={f === filter}
                key={f}
                onClick={() => {
                  setFilter(f);
                  indexTo(0);
                  setRound(0);
                  setStamp("");
                }}
              >
                {f === "all" ? "All" : f}
              </button>
            ))}
          </div>
          <div
            ref={board}
            className="deck"
            tabIndex={0}
            aria-label="Element deck. Left to pass, right to bond, Enter for profile."
            onKeyDown={(ev) => {
              if (ev.target !== ev.currentTarget || done || result) return;
              if (["ArrowLeft", "ArrowRight", "Enter"].includes(ev.key))
                ev.preventDefault();
              if (ev.key === "ArrowLeft") pick(false);
              if (ev.key === "ArrowRight") pick(true);
              if (ev.key === "Enter") location.href = "/profile/" + e.symbol;
            }}
          >
            {result ? (
              <article className="match">
                <Heart size={38} />
                <h2>
                  {result.kind === "not-looking"
                    ? "Not looking right now"
                    : result.kind === "metallic"
                      ? "Group House Match!"
                      : "It’s a Match!"}
                </h2>
                <h3>
                  {tray.join(" + ")} · {kinds[result.kind]}
                </h3>
                <p>
                  {result.kind === "not-looking"
                    ? "The noble gas already has a full outer shell."
                    : result.kind === "metallic"
                      ? "Both metals contribute to a shared electron sea."
                      : "This pair illustrates a prediction based on its attraction scores."}
                </p>
                {result.grayZone && (
                  <p>
                    Gray zone · Metal–nonmetal compounds are commonly classified
                    as ionic.
                  </p>
                )}
                <Link
                  href={
                    result.kind === "not-looking"
                      ? "/how-it-works#o2"
                      : result.kind === "metallic"
                        ? "/metallic#m1"
                        : result.kind === "ionic"
                          ? "/ionic#" +
                            (tray.includes("Mg") && tray.includes("Cl")
                              ? "i2-mgcl2"
                              : "i1")
                          : "/covalent#c1"
                  }
                >
                  See how this bond works →
                </Link>
                <p>
                  <Link href="/attraction#e3">Check compatibility</Link>
                </p>
                <button onClick={reset}>Keep swiping</button>
              </article>
            ) : done ? (
              <article className="match">
                <h2>You’ve seen everyone!</h2>
                <button
                  onClick={() => {
                    indexTo(0);
                    setRound(round + 1);
                  }}
                >
                  Shuffle again
                </button>
              </article>
            ) : (
              <>
                <motion.div
                  key={e.symbol}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDrag={(_, info) =>
                    setStamp(
                      Math.abs(info.offset.x) > 30
                        ? info.offset.x > 0
                          ? "BOND"
                          : "PASS"
                        : "",
                    )
                  }
                  onDragEnd={(_, info) => {
                    if (
                      Math.abs(info.offset.x) > 120 ||
                      Math.abs(info.velocity.x) > 500
                    )
                      pick(
                        (Math.abs(info.offset.x) > 120
                          ? info.offset.x
                          : info.velocity.x) > 0,
                      );
                    setStamp("");
                  }}
                  style={{ touchAction: "pan-y" }}
                  initial={reduced ? false : { opacity: 0.7 }}
                  animate={{ opacity: 1 }}
                >
                  <ProfileCard e={e} />
                  {stamp && <b className="stamp">{stamp}</b>}
                </motion.div>
                <div className="deckbuttons">
                  <button
                    aria-label={"Pass on " + e.name}
                    onClick={() => pick(false)}
                  >
                    <X />
                    Pass
                  </button>
                  <button
                    className="primary"
                    aria-label={"Bond with " + e.name}
                    onClick={() => pick(true)}
                  >
                    <Heart />
                    Bond
                  </button>
                </div>
                <Link href={"/profile/" + e.symbol}>Open full profile →</Link>
              </>
            )}
          </div>
        </section>
        <aside className="panel tray">
          <small className="eyebrow">LAB TRAY</small>
          <h2>Your pair</h2>
          <div className="slots">
            {[0, 1].map((i) => (
              <span key={i}>
                {tray[i] ? <Avatar symbol={tray[i]} /> : i + 1}
              </span>
            ))}
          </div>
          <p aria-live="polite">
            {result
              ? kinds[result.kind]
              : tray.length
                ? "Pick one more element."
                : "Pick two elements to check compatibility."}
          </p>
          <small>
            Focus the deck and use ← to pass, → to bond, or Enter to open a
            profile.
          </small>
        </aside>
      </div>
    </>
  );
}
export function Calculator() {
  const [a, A] = useState("H"),
    [b, B] = useState("Cl"),
    one = element(a),
    two = element(b),
    r = classifyBond(one, two);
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
        <small>PREDICTED BOND</small>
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
        {el && <Link href={"/profile/" + sym}>View profile →</Link>}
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
    label,
    list: elements.filter((f) => f !== e && classifyBond(e, f).kind === key),
  }));
  return (
    <>
      <div className="pagehead">
        <small className="eyebrow">ELEMENT PROFILE · NO. {e.z}</small>
        <h1>{e.name}</h1>
      </div>
      <div className="discovergrid">
        <ProfileCard e={e} />
        <section className="panel">
          <h2>Compatible with…</h2>
          {groups
            .filter((g) => g.list.length)
            .map((g) => (
              <div key={g.label}>
                <h3>{g.label}</h3>
                <div className="controls">
                  {g.list.map((f) => (
                    <Link key={f.symbol} href={"/profile/" + f.symbol}>
                      {f.symbol}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          <h3>Appears in</h3>
          <p>{e.examples}</p>
          <Link
            href={
              "/" +
              (e.category === "noble-gas"
                ? "how-it-works"
                : e.category === "metal"
                  ? "ionic"
                  : "covalent")
            }
          >
            Explore the chapter <ArrowRight size={14} />
          </Link>
        </section>
      </div>
    </>
  );
}
