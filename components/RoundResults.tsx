"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Heart, HeartCrack, RotateCcw } from "lucide-react";
import { appBond, kinds, type Element } from "@/lib/chemistry";
import theme from "./Home.module.css";
import styles from "./RoundResults.module.css";

export type RoundCall = {
  partner: Element;
  candidate: Element;
  kept: boolean;
  bond: ReturnType<typeof appBond>;
};

function Avatar({ element }: { element: Element }) {
  return <span className={styles.avatar} data-category={element.category} aria-hidden="true">{element.symbol}</span>;
}

function Connections({ calls, missed = false }: { calls: RoundCall[]; missed?: boolean }) {
  const Icon = missed ? HeartCrack : Heart;
  return (
    <section className={styles.connections}>
      <h2><Icon aria-hidden="true" /> {missed ? "Missed Connections" : "Your Matches"}</h2>
      {calls.length ? (
        <ul>{calls.map(({candidate, partner, bond}, i) => (
          <li key={i}>
            <Avatar element={candidate} />
            <strong>{candidate.name}</strong>
            <span>{kinds[bond.kind]}{bond.deltaEN !== null && <> · ΔEN {bond.deltaEN.toFixed(2)}</>}</span>
            <span className="visually-hidden"> with {partner.name}</span>
          </li>
        ))}</ul>
      ) : <p>{missed ? "No missed connections this round." : "No matches this round."}</p>}
    </section>
  );
}

export function RoundResults({ calls, onPlayAgain }: { calls: RoundCall[]; onPlayAgain: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }, []);

  const matches = calls.filter(({ kept, bond }) => kept && bond.kind !== "not-looking");
  const missed = calls.filter(({ kept, bond }) => !kept && bond.kind !== "not-looking");
  const good = calls.filter(({ kept, bond }) => kept === (bond.kind !== "not-looking")).length;
  const best = matches[0];

  return (
    <section className={`${theme.theme} ${styles.page}`} aria-labelledby="round-over">
      <div className={styles.inner}>
        <header className={styles.hero}>
          <h1 id="round-over" ref={heading} tabIndex={-1}>Round Over
            <svg viewBox="0 0 126 65" aria-hidden="true"><path d="M2 60C40 68 90 53 112 30 138 3 109-9 98 13 91-9 65 0 74 23L83 36" /></svg>
          </h1>
          <p className={styles.score}><strong>{good}</strong> / {calls.length} good calls</p>
          <svg className={styles.orbit} viewBox="0 0 300 180" aria-hidden="true">
            <path d="M150 164C120 143 46 92 50 45 54 3 110 6 150 45 188 5 245 4 251 44 259 91 181 144 150 164Z" />
            <ellipse cx="150" cy="85" rx="137" ry="21" transform="rotate(-14 150 85)" opacity=".4" />
            <ellipse cx="150" cy="85" rx="112" ry="19" transform="rotate(38 150 85)" opacity=".23" />
            <circle cx="19" cy="118" r="6" fill="currentColor" /><circle cx="281" cy="52" r="5" fill="currentColor" />
            <Heart x="129" y="68" width="42" height="42" fill="currentColor" />
          </svg>
        </header>
        <section className={styles.best}>
          <h2>Best Date{best ? ` for ${best.partner.name}` : ""}</h2>
          {best ? (
            <div className={styles.bestRow}>
              <Avatar element={best.partner} /><Avatar element={best.candidate} />
              <div><strong>{best.candidate.name}</strong><p>{kinds[best.bond.kind]}</p></div>
              <span className={styles.badge}>
                {best.bond.deltaEN !== null ? `ΔEN ${best.bond.deltaEN.toFixed(2)}` : kinds[best.bond.kind]}
              </span>
            </div>
          ) : <p>No date to highlight this round.</p>}
        </section>
        <Connections calls={matches} />
        <Connections calls={missed} missed />
        <div className={styles.actions}>
          <button type="button" onClick={onPlayAgain}><RotateCcw aria-hidden="true" /> Play Again</button>
          <Link href="/#profiles">Change Element</Link>
        </div>
      </div>
    </section>
  );
}
