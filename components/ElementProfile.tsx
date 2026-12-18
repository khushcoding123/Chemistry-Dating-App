import { useId } from "react";
import Link from "next/link";
import { Atom, Focus, Heart, Share2 } from "lucide-react";
import { ElectronDiagram } from "./ElectronDiagram";
import type { Element } from "@/lib/chemistry";
import { catLabel } from "./Identity";
import styles from "./Home.module.css";

const commonBonds: Record<string, string> = {
  metal: "Ionic, Metallic",
  nonmetal: "Covalent, Ionic",
  metalloid: "Covalent",
  "noble-gas": "None typical",
};

export function matchingHref(element: Element) {
  return `/discover/?element=${element.symbol}`;
}

export function ElementProfile({ element: e }: { element: Element }) {
  const titleId = useId();
  const isHydrogen = e.symbol === "H";
  const examples = e.examples.split(", ");
  return (
    <article className={styles.profile} aria-labelledby={titleId} aria-live="polite">
      <header className={styles.profileHero}>
        <div className={styles.profileIdentity}>
          <span className={styles.atomicNumber}>{e.z}</span>
          <span className={styles.profileSymbol} aria-hidden="true">{e.symbol}</span>
          <h2 id={titleId}>{e.name}</h2>
          <span className={styles.profileTag}>{isHydrogen ? "The Instigator" : `Group ${e.group} · Period ${e.period}`}</span>
        </div>
        <ElectronDiagram element={e} className={styles.diagram} />
        <Link href={matchingHref(e)} className={styles.profileHeart} aria-label={`Start matching with ${e.name}`}>
          <Heart aria-hidden="true" />
        </Link>
      </header>
      <p className={styles.bio}><span>{e.bio}</span></p>
      <dl className={styles.stats}>
        <div>
          <Atom aria-hidden="true" />
          <dt>Valence Electrons</dt>
          <dd>{e.valence ?? "Varies"}</dd>
        </div>
        <div>
          <Focus aria-hidden="true" />
          <dt>Electronegativity</dt>
          <dd>{e.en?.toFixed(2) ?? "—"}</dd>
        </div>
        <div>
          <Share2 aria-hidden="true" />
          <dt>Common Bonds</dt>
          <dd>{commonBonds[e.category]}</dd>
        </div>
      </dl>
      <section className={styles.about} aria-label="About Me">
        <h3>About Me</h3>
        <ul>
          <li>{catLabel[e.category]}</li>
          <li>{isHydrogen ? "Wants a stable duet (full first shell)" : e.looking}</li>
          <li>{isHydrogen ? `Common in covalent bonds (e.g., ${examples[0]}, ${examples.at(-1)})` : e.examples}</li>
        </ul>
      </section>
    </article>
  );
}
