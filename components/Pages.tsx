"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Heart } from "lucide-react";
import { elements, type ElementProfile } from "@/data/elements";
import { compat, MATCH_AT, TIERS } from "@/lib/match";
import { useStored, type SavedMatch } from "@/lib/store";
import { HeartOrbit } from "./HeartOrbit";
import { LessonDiagram } from "./LessonDiagram";
import { Mini, PairMini } from "./Avatar";
import { Sheet, DateView, ProfileView, ScorePill, el } from "./Sheets";

function useDate() {
  const [date, setDate] = useState<[string, string] | null>(null);
  const sheet = (
    <Sheet open={!!date} onClose={() => setDate(null)} label="Date details">
      {date && <DateView a={date[0]} b={date[1]} />}
    </Sheet>
  );
  return [setDate, sheet] as const;
}

export function MatchesList() {
  const [matches, setMatches] = useStored<SavedMatch[]>("matches", []);
  const [open, sheet] = useDate();
  return (
    <div className="page">
      <div className="pagehead">
        <h1>Matches</h1>
        {matches.length > 0 && (
          <button className="linkbtn" onClick={() => setMatches([])}>
            Clear all
          </button>
        )}
      </div>
      {matches.length === 0 ? (
        <div className="empty">
          <Heart size={40} aria-hidden="true" />
          <p>No matches yet.</p>
          <Link className="btn primary" href="/">
            Start swiping
          </Link>
        </div>
      ) : (
        <ul className="matchlist">
          {matches.map((m) => {
            const c = compat(m.a, m.b);
            return (
              <li key={m.a + m.b}>
                <button onClick={() => open([m.a, m.b])}>
                  <PairMini a={el(m.a)} b={el(m.b)} size={48} />
                  <span className="mlname">
                    {el(m.a).name} + {el(m.b).name}
                    <small>{[c.date.formula, c.bond].filter(Boolean).join(" · ")}</small>
                  </span>
                  <ScorePill c={c} />
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {sheet}
    </div>
  );
}

const filters: [string, string, (e: ElementProfile) => boolean][] = [
  ["all", "All", () => true],
  ["givers", "Givers", (e) => e.category === "metal"],
  ["takers", "Takers & sharers", (e) => e.category === "nonmetal"],
  ["between", "In-between", (e) => e.category === "metalloid"],
  ["single", "Not looking", (e) => e.category === "noble-gas"],
];

export function ElementGrid() {
  const [f, setF] = useState("all");
  const test = filters.find((x) => x[0] === f)![2];
  return (
    <div className="page">
      <h1>Profiles</h1>
      <div className="filters" role="group" aria-label="Filter profiles">
        {filters.map(([id, label]) => (
          <button key={id} aria-pressed={f === id} onClick={() => setF(id)}>
            {label}
          </button>
        ))}
      </div>
      <ul className="elgrid">
        {elements.filter(test).map((e) => (
          <li key={e.symbol}>
            <Link href={`/elements/${e.symbol}/`} className="eltile">
              <Mini e={e} size={56} />
              <span className="ptname">{e.name}</span>
              <small>{e.vibe}</small>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProfilePage({ sym }: { sym: string }) {
  const [open, sheet] = useDate();
  return (
    <div className="page narrow">
      <Link href="/elements/" className="back">
        ← All profiles
      </Link>
      <ProfileView e={el(sym)} onDate={(b) => open([sym, b])} page />
      {sheet}
    </div>
  );
}

const lessons: { title: string; term: string; points: string[]; try: [string, string] }[] = [
  {
    title: "Everyone wants a full shell",
    term: "Octet rule",
    points: ["Many main-group atoms are stable with eight valence electrons", "Hydrogen and helium fill their first shell with two electrons", "Noble gases already have it: not looking"],
    try: ["Na", "Ne"],
  },
  {
    title: "Opposites attract",
    term: "Ionic bond",
    points: ["A metal gives electrons away", "A nonmetal takes them", "+ and − ions stick together"],
    try: ["Na", "Cl"],
  },
  {
    title: "Sharing is caring",
    term: "Covalent bond",
    points: ["Two nonmetals share electron pairs", "Each shared pair is one bond", "C shares 4 pairs, N 3, O 2, H 1"],
    try: ["H", "O"],
  },
  {
    title: "Who pulls harder?",
    term: "Electronegativity (χ)",
    points: ["Gap 0–0.4: even share (nonpolar)", "Gap above 0.4 through 1.7: uneven sharing (polar)", "Gap over 1.7: electrons move (ionic)"],
    try: ["H", "Cl"],
  },
  {
    title: "The group house",
    term: "Metallic bond",
    points: ["Metals pool their outer electrons", "That shared “sea” holds them together", "It’s why metals conduct and bend"],
    try: ["Cu", "Zn"],
  },
  {
    title: "Making it official",
    term: "Names & formulas",
    points: ["Charges must cancel: Mg²⁺ + 2 Cl⁻ = MgCl₂", "Ionic: metal first, nonmetal ends in -ide", "Two nonmetals use prefixes: CO₂ = carbon dioxide"],
    try: ["Mg", "Cl"],
  },
];

const sources = [
  "Periodic Table Reference for Advanced Chemistry (element data)",
  "OpenStax Chemistry 2e, sections 2.7, 7.1–7.3 and 10.5",
  "Royal Society of Chemistry, Periodic Table",
  "Class notes: Unit 1, Basic Bonding",
];

export function Learn() {
  const [open, sheet] = useDate();
  return (
    <div className="page learnpage">
      <header className="learnhero"><HeartOrbit /><p className="eyebrow">Learn the chemistry</p><h1>How Dating Works Here</h1><p>A quick guide to how elements bond and form compounds.</p></header>
      <ol className="lessons">
        {lessons.map((l, i) => (
          <li key={l.title} className="lesson">
            <h2>
              {l.title}
              <small>{l.term}</small>
            </h2>
            <div className="lessonbody">
            <ul className="bullets">
              {l.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <LessonDiagram chapter={[0, 1, 2, 4, 3, 5][i]} />
            </div>
            <button className="trybtn" onClick={() => open(l.try)}>
              <PairMini a={el(l.try[0])} b={el(l.try[1])} size={28} />
              Try {l.try[0]} + {l.try[1]}
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </li>
        ))}
        <li className="lesson scoring">
          <h2>
            How scores work
            <small>Chemistry score</small>
          </h2>
          <ul className="tierlist">
            {TIERS.map((t, i) => (
              <li key={t.label}>
                <span className={"score t-" + t.tone}>
                  <b>{t.min === 0 ? "0" : t.min + (i === 0 ? "+" : "–" + (TIERS[i - 1].min - 1))}%</b> {t.label}
                </span>
              </li>
            ))}
          </ul>
          <ul className="bullets">
            <li>{MATCH_AT}% or more counts as a match.</li>
            <li>Electronegativity cutoffs are approximate guidelines.</li>
            <li>Built from the pull gap and electron fit</li>
          </ul>
        </li>
      </ol>
      <details className="sources">
        <summary>Sources</summary>
        <ul>
          {sources.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </details>
      {sheet}
    </div>
  );
}

