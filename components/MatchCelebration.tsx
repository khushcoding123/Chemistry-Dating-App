"use client";

import { useId, useEffect, useRef, useState, Fragment } from "react";
import Link from "next/link";
import { Atom, ChevronDown, FlaskConical, Heart, HeartCrack, Layers2, MessageCircle, X, Zap } from "lucide-react";
import { personalities } from "@/data/element-personalities";
import { type Element, appBond, kinds } from "@/lib/chemistry";
import { outcome } from "@/lib/pairs";
import { ElectronDiagram } from "./ElectronDiagram";
import { Formula } from "./Identity";
import { Viewer3D } from "./Viewer3D";
import homeStyles from "./Home.module.css";
import styles from "./MatchCelebration.module.css";

function CompoundFormula({ value }: { value: string }) {
  return <Formula f={value.replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080))} />;
}

function ElementCard({ element }: { element: Element }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardIdentity}>
        <span aria-label={`Atomic number ${element.z}`}>{element.z}</span>
        <b aria-hidden="true">{element.symbol}</b>
        <span>{element.name}</span>
      </div>
      <ElectronDiagram element={element} className={styles.atom} />
      <span className={styles.personality}>{personalities[element.symbol]}</span>
    </div>
  );
}

export function MatchCelebration({
  pair,
  result,
  href,
  prediction,
  onKeepSwiping,
}: {
  pair: [Element, Element];
  result: ReturnType<typeof appBond>;
  href: string;
  prediction?: { label: string; correct: boolean };
  onKeepSwiping: () => void;
}) {
  const [first, second] = pair;
  const heading = useRef<HTMLHeadingElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitle = useId();
  const [detailsOpen, setDetailsOpen] = useState(false);
  function openDetails() {
    dialog.current?.showModal();
    setDetailsOpen(true);
  }
  const match = result.kind !== "not-looking";
  const incorrect = prediction?.correct === false;
  const showWhy = incorrect || !match;
  const metallic = result.kind === "metallic";
  const compound = outcome(first.symbol, second.symbol, result.kind);
  const formulas = compound.formulas ?? (compound.formula ? [compound.formula] : []);
  const showFormula = formulas.length > 0 && result.kind !== "metallic";
  const summary = match
    ? compound.status === "several"
      ? showFormula ? "More than one possibility together." : "This pair can have more than one outcome."
      : compound.name ?? kinds[result.kind]
    : "A noble gas already has a full outer shell.";
  const bondLabel = kinds[result.kind];
  const bondExplanation = result.kind === "ionic"
    ? "One atom gives up electrons and the other takes them. The bond is the attraction between the ions that result."
    : result.kind === "polar-covalent"
      ? `They share electron pairs, pulled toward ${pair.find((e) => e.symbol === result.partialNegative)?.name ?? second.name}.`
      : result.kind === "nonpolar-covalent"
        ? "They share electron pairs almost evenly."
        : null;
  const predictionText = prediction && (prediction.correct
    ? "Your prediction was right."
    : `You predicted ${prediction.label.toLowerCase()}. The result was ${bondLabel.toLowerCase()}.`);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, []);

  return (
    <section className={`${homeStyles.theme} ${styles.celebration}`} aria-labelledby="celebration-title">
      <div className={styles.content}>
        {match && (
          <div className={styles.decorations} aria-hidden="true">
            <Heart className={styles.backdropHeart} />
            <Heart className={styles.spark} />
            <Heart className={styles.spark} />
            <Heart className={styles.spark} />
            <Heart className={styles.spark} />
          </div>
        )}
        <header className={styles.headline} data-match={match}>
          {match && (
            <>
              <svg className={styles.rays} viewBox="0 0 60 60" aria-hidden="true">
                <path d="M25 8L43 20M5 27L34 32M16 49L38 43" />
              </svg>
              <svg className={styles.rays} viewBox="0 0 60 60" aria-hidden="true">
                <path d="M25 8L43 20M5 27L34 32M16 49L38 43" />
              </svg>
            </>
          )}
          <h1 id="celebration-title" ref={heading} tabIndex={-1}>{match ? "It’s a Match!" : "Not looking right now"}</h1>
          <p>{match ? `You and ${second.name} have chemistry!` : `${first.name} and ${second.name} show no ordinary bond.`}</p>
        </header>
        <div className={styles.cards} aria-label="Selected elements">
          <ElementCard element={first} />
          <ElementCard element={second} />
          <div className={styles.center} aria-hidden="true">
            {match ? <><Heart className={styles.largeHeart} /><Heart className={styles.smallHeart} /></> : <Atom className={styles.noBondIcon} />}
          </div>
        </div>
        <button className={styles.summary} type="button" aria-haspopup="dialog"
          onClick={openDetails}>
          <span className={styles.summaryHeading}>
            <FlaskConical aria-hidden="true" />
            <span>
              {showFormula ? formulas.map((value, i) => (
                <Fragment key={value}>
                  {i > 0 && <span className={styles.joiner}>{i === formulas.length - 1 ? " and " : ", "}</span>}
                  <CompoundFormula value={value} />
                </Fragment>
              )) : match ? bondLabel : "No compound"}
            </span>
            <ChevronDown className={styles.more} aria-hidden="true" />
          </span>
          {summary !== bondLabel && <span>{summary}</span>}
          {predictionText && <span className={styles.prediction}>{predictionText}</span>}
          <span className="visually-hidden">View bond details</span>
        </button>
        <div className={styles.actions}>
          <button type="button" aria-haspopup="dialog" onClick={openDetails}><MessageCircle aria-hidden="true" /> {showWhy ? "Why?" : "See the Date"}</button>
          <button type="button" onClick={onKeepSwiping}><Layers2 aria-hidden="true" /> Keep Swiping</button>
        </div>
      </div>
      <dialog ref={dialog} className={styles.dialog} data-feedback={showWhy} aria-labelledby={dialogTitle} onClose={() => setDetailsOpen(false)}>
        <form method="dialog" className={styles.closeDate}>
          <button type="submit" aria-label="Close bond details" autoFocus><X aria-hidden="true" /></button>
        </form>
        <header className={styles.dateHeader}>
          <div className={styles.dateAvatars} aria-hidden="true">
            <span>{first.symbol}<small>{first.z}</small></span>
            <Heart />
            <span>{second.symbol}<small>{second.z}</small></span>
          </div>
          {showWhy ? (
            <div className={styles.whyBanner}>
              <HeartCrack aria-hidden="true" />
              <div>
                <strong>{incorrect ? "Incorrect Prediction" : "Not a Match"}</strong>
                <p>{incorrect ? predictionText : "Here’s why they don’t form an ordinary bond."}</p>
              </div>
            </div>
          ) : <Atom className={styles.dateAtom} aria-hidden="true" />}
          <h2 id={dialogTitle}>{first.name} + {second.name}</h2>
          <p className={styles.compatibility}><Heart aria-hidden="true" /> {metallic ? "Metallic compatibility" : match ? "It’s a Match!" : "No ordinary bond"}</p>
          <div className={styles.dateBadges}>
            <span><Layers2 aria-hidden="true" /> {bondLabel}{result.kind === "ionic" || metallic ? " bond" : ""}</span>
            {result.deltaEN !== null && <span><Zap aria-hidden="true" /> Pull gap ΔEN {result.deltaEN.toFixed(2)}</span>}
          </div>
        </header>
        <div className={styles.dateChemistry}>
          <section>
            <h3>They Make</h3>
            <p className={styles.dateFormula}>
              {metallic && showWhy ? "Metal mix" : formulas.length ? formulas.map((value, i) => (
                <Fragment key={value}>{i > 0 && (i === formulas.length - 1 ? " and " : ", ")}<CompoundFormula value={value} /></Fragment>
              )) : match ? "No single formula" : "No compound"}
            </p>
            <p>{summary}</p>
            {compound.ratio && <p>Ratio {compound.ratio}</p>}
          </section>
          <section>
            <h3>{incorrect ? "Why the Prediction Missed" : match ? "Why It Works" : "Why It Doesn’t Work"}</h3>
            <ul>
              {bondExplanation && <li>{bondExplanation}</li>}
              <li>{compound.why}</li>
              {metallic && showWhy ? <li>The lattice is an illustrative model of pure copper. The app does not establish an alloy structure for this pair.</li> : compound.others && <li>{compound.others}</li>}
              {result.grayZone && <li>ΔEN suggests polar covalent bonding, while a metal with a nonmetal usually forms an ionic solid.</li>}
            </ul>
          </section>
        </div>
        {detailsOpen && compound.model && (
          <section className={styles.dateModel}>
            <h3><Layers2 aria-hidden="true" /> See It in 3D</h3>
          <Viewer3D
            model={compound.model}
            styles={compound.model.kind === "molecule"}
            label={`3D model of ${compound.formula ?? compound.model.formula}`}
            pickHint={compound.model.kind === "lattice" && !compound.model.sea ? "Tap an ion to highlight its nearest neighbors." : undefined}
            fallback={compound.formula ? <span className="v3big"><CompoundFormula value={compound.formula} /></span> : null}
          />
          </section>
        )}
        <Link className={styles.dateLesson} href={href}>See how this bond works</Link>
      </dialog>
    </section>
  );
}
