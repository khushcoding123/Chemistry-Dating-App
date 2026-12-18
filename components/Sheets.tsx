"use client";
import { HeartCrack, Layers2 } from "lucide-react";
import { MATCH_AT } from "@/lib/match";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { X, ChevronRight } from "lucide-react";
import { elements, familyName, type ElementProfile } from "@/data/elements";
import { compat, rankFor, type Compat } from "@/lib/match";
import { AtomArt, Mini, PairMini, bg } from "./Avatar";
import { Viewer3D } from "./Viewer3D";

export const el = (s: string) => elements.find((e) => e.symbol === s)!;

/** Modal sheet built on <dialog>: Esc closes, focus stays inside, backdrop tap closes. */
export function Sheet({
  open,
  onClose,
  label,
  children,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={"sheet " + className}
      aria-label={label}
      onClose={onClose}
      onClick={(ev) => ev.target === ref.current && onClose()}
    >
      {open && (
        <div className="sheetbody">
          <button className="sheetclose" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}

export function ScorePill({ c, big = false }: { c: Compat; big?: boolean }) {
  return (
    <span className={"score t-" + c.tier.tone + (big ? " big" : "")}>
      <b>{c.score}%</b> {c.tier.label}
    </span>
  );
}

export function Meter({ c }: { c: Compat }) {
  return (
    <span className={"meter t-" + c.tier.tone} role="img" aria-label={`Chemistry score ${c.score} out of 100`}>
      <i style={{ width: Math.max(c.score, 2) + "%" }} />
    </span>
  );
}

/** What the pair forms, as one short block. */
export function Makes({ c }: { c: Compat }) {
  const d = c.date;
  if (c.kind === "not-looking") return <p className="makes none">Nothing. A full shell means no bond.</p>;
  if (c.kind === "metallic")
    return (
      <p className="makes">
        <b className="formula">{c.score > 50 ? "Alloy" : "Metal mix"}</b>
        <span>{c.reasons[2]}</span>
      </p>
    );
  if (d.status === "example")
    return (
      <p className="makes">
        <b className="formula">{d.formula}</b>
        <span>
          {c.name ?? ""}
          {d.ratio ? (c.name ? " · " : "") + d.ratio : ""}
        </span>
      </p>
    );
  return (
    <p className="makes">
      <b className="formula small">{d.others && !/^For a/.test(d.others) ? d.others : "No single compound"}</b>
      <span>{d.status === "several" ? "More than one possibility" : ""}</span>
    </p>
  );
}

export function DateView({ a, b }: { a: string; b: string }) {
  const c = compat(a, b),
    A = el(a),
    B = el(b),
    model = c.date.model;
  return (
    <div className="dateview" data-feedback={c.score < MATCH_AT}>
      <div className="datehead">
        <PairMini a={A} b={B} size={56} />
        <h2>
          {A.name} + {B.name}
        </h2>
        <ScorePill c={c} big />
        <Meter c={c} />
      </div>
      {c.score < MATCH_AT && <aside className="whyfeedback"><HeartCrack aria-hidden="true" /><div>
        <strong>Not a Match</strong><p>{c.kind === "metallic" ? "Metallic bonding can still occur." : "This pair falls below the game’s match threshold."}</p>
      </div></aside>}
      <ul className="chips">
        <li>{c.bond}</li>
        {c.deltaEN !== null && <li>Pull gap ΔEN {c.deltaEN.toFixed(2)}</li>}
      </ul>
      <div className="datechem"><section><h3>They Make</h3><Makes c={c} /></section>
      <section><h3>{c.score < MATCH_AT ? "Why They Missed the Match" : "Why It Works"}</h3>
      <ul className="bullets">
        {c.reasons.map((r) => (
          <li key={r}>{r}</li>
        ))}
        {c.kind === "metallic" && <li>The pure-copper lattice illustrates metallic bonding and does not establish an alloy structure for this pair.</li>}
      </ul></section></div>
      {model && (
        <section className="date3d">
          <h3><Layers2 aria-hidden="true" /> See It in 3D</h3>
          <Viewer3D
            model={model}
            label={`3D model: ${c.kind === "metallic" ? "metal lattice (copper shown)" : (c.date.name ?? c.date.formula ?? "compound")}`}
            className="dateviewer"
            fallback={<span className="v3big">{c.kind === "metallic" ? "Cu" : (c.date.formula ?? "")}</span>}
            styles={model.kind === "molecule"}
          />
        </section>
      )}
    </div>
  );
}

const melt = (k: number | null) => (k === null ? "—" : Math.round(k - 273.15) + " °C");

export function ProfileView({
  e,
  onDate,
  page = false,
}: {
  e: ElementProfile;
  onDate: (b: string) => void;
  page?: boolean;
}) {
  const top = rankFor(e.symbol).slice(0, 5);
  const H = page ? "h1" : "h2";
  return (
    <div className={"profileview" + (page ? " onpage" : "")}>
      <div className="profphoto" style={{ background: bg(e.family) }}>
        <AtomArt e={e} />
      </div>
      <div className="profmain">
        <H className="profname">
          {e.name} <span className="age" title="Atomic number">{e.z}</span>
        </H>
        <p className="vibe">
          {e.vibe} · {familyName[e.family]}
        </p>
        <p className="bio">“{e.bio}”</p>
        <ul className="tags">
          {e.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <dl className="wants">
          <div>
            <dt>Looking for</dt>
            <dd>{e.wants}</dd>
          </div>
          <div>
            <dt>Ick</dt>
            <dd>{e.ick}</dd>
          </div>
        </dl>
        <dl className="stats">
          <div>
            <dt>Outer electrons</dt>
            <dd>{e.valence}</dd>
          </div>
          <div>
            <dt>Pull (χ)</dt>
            <dd>{e.en ?? "—"}</dd>
          </div>
          <div>
            <dt>At room temp</dt>
            <dd>{e.phase}</dd>
          </div>
          <div>
            <dt>Melts at</dt>
            <dd>{melt(e.meltK)}</dd>
          </div>
          <div>
            <dt>Size</dt>
            <dd>{e.radius} pm</dd>
          </div>
          <div>
            <dt>Charges</dt>
            <dd>{e.ox}</dd>
          </div>
        </dl>
        <p className="fact">
          <b>Fun fact</b> {e.fact}
        </p>
        <h3>Best dates</h3>
        {e.category === "noble-gas" ? (
          <p className="muted">Not looking. Noble gases don’t bond.</p>
        ) : (
          <ol className="toplist">
            {top.map((c) => (
              <li key={c.b}>
                <button onClick={() => onDate(c.b)}>
                  <Mini e={el(c.b)} size={36} />
                  <span className="tlname">
                    {el(c.b).name}
                    <small>{c.date.formula ?? c.bond}</small>
                  </span>
                  <ScorePill c={c} />
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        )}
        {page && e.category !== "noble-gas" && (
          <Link className="btn primary block" href={"/?me=" + e.symbol}>
            Play as {e.name}
          </Link>
        )}
      </div>
    </div>
  );
}
