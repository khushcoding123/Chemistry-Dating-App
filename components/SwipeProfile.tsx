"use client";

import { useId, useRef } from "react";
import Link from "next/link";
import { Info, X } from "lucide-react";
import { personalities } from "@/data/element-personalities";
import type { Element } from "@/lib/chemistry";
import { ElectronDiagram } from "./ElectronDiagram";
import { catLabel } from "./Identity";
import styles from "./Swipe.module.css";

function elementFamily(e: Element) {
  if (e.group === 17) return "Halogen";
  if (e.category === "metal" && e.group === 1) return "Alkali metal";
  if (e.category === "metal" && e.group === 2) return "Alkaline earth metal";
  return `Group ${e.group}`;
}

export function SwipeProfile({ element: e }: { element: Element }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const detailsTitle = useId();
  const properties = [
    ["Atomic number", e.z],
    ["Valence electrons", e.valence ?? "Varies"],
    ["Electronegativity", e.en?.toFixed(2) ?? "—"],
    ["Electron configuration", e.config],
    ["Common ions", e.ions],
    ["Examples", e.examples],
  ] as const;

  return (
    <article className={styles.card} aria-labelledby={title}>
      <div className={styles.art}>
        <span className={styles.nameTag} aria-hidden="true">{e.name}</span>
        <button type="button" className={styles.info} aria-label={`About ${e.name}`}
          onPointerDown={(event) => event.stopPropagation()} onClick={() => dialog.current?.showModal()}>
          <Info aria-hidden="true" />
        </button>
        <ElectronDiagram element={e} className={styles.atom} variant="swipe" />
      </div>
      <div className={styles.cardDetails}>
        <h2 id={title}>{e.name} <span aria-label={`Atomic number ${e.z}`}>{e.z}</span></h2>
        <p className={styles.personality}>{personalities[e.symbol]}</p>
        <p className={styles.bio}>{e.bio}</p>
        <ul className={styles.properties} aria-label="Chemical properties">
          <li>{elementFamily(e)}</li>
          <li>{catLabel[e.category]}</li>
          <li>{e.symbol === "F" ? "Highly reactive" : e.valence === null ? "Variable valence" : `Valence electrons: ${e.valence}`}</li>
        </ul>
      </div>
      <dialog ref={dialog} className={styles.infoDialog} aria-labelledby={detailsTitle}
        onPointerDown={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.stopPropagation()}>
        <div className={styles.dialogHeader}>
          <h2 id={detailsTitle}>About {e.name}</h2>
          <form method="dialog">
            <button type="submit" aria-label="Close details"><X aria-hidden="true" /></button>
          </form>
        </div>
        <dl className={styles.facts}>
          {properties.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p>{e.looking}</p>
        <Link href={`/profile/${e.symbol}`} onClick={() => dialog.current?.close()}>Full profile</Link>
      </dialog>
    </article>
  );
}
