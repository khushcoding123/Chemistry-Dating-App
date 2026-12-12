"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { chapters } from "@/data/chapters";
import { element } from "@/lib/chemistry";
import { read } from "@/lib/storage";
import { ProfileCard } from "./Identity";
import { Rings, chapterRings } from "./Valence";

/** Two real profile cards, fanned. Hovering opens the fan; clicking goes to the deck. */
export function HeroDeck() {
  return (
    <Link
      href="/discover"
      className="herodeck"
      aria-label="Open the element deck, starting with sodium and chlorine"
    >
      <div className="herocard back" aria-hidden="true">
        <ProfileCard e={element("Cl")} />
      </div>
      <div className="herocard front" aria-hidden="true">
        <ProfileCard e={element("Na")} />
      </div>
    </Link>
  );
}

const ranges = ["O1–O3", "I1–I4", "C1–C6", "M1–M2", "E1–E3", "N1–N2"];

export function ChapterList() {
  const [seen, setSeen] = useState<string[]>([]);
  useEffect(() => setSeen(read<string[]>("visited", [])), []);
  const count = chapters.filter((c) => seen.includes(c.slug)).length;
  const next = chapters.find((c) => !seen.includes(c.slug)) ?? chapters[0];
  return (
    <section className="journey bleed" aria-labelledby="journey-title">
      <div className="journeyhead">
        <div>
          <h2 id="journey-title">Six chapters, one bond at a time</h2>
          <p>
            {count === 0
              ? "Start with the octet rule. Each chapter takes about five minutes."
              : count === chapters.length
                ? "You’ve opened every chapter. The self-evaluation is next."
                : `You’ve opened ${count} of ${chapters.length}. Next up: ${next.formal}.`}
          </p>
        </div>
        {count > 0 && (
        <div
          className="progressbar"
          role="progressbar"
          aria-label="Chapters opened"
          aria-valuemin={0}
          aria-valuemax={chapters.length}
          aria-valuenow={count}
        >
          {chapters.map((c) => (
            <i key={c.slug} className={seen.includes(c.slug) ? "on" : ""} />
          ))}
        </div>
        )}
      </div>
      <ol className="chapterplates">
        {chapters.map((c, i) => (
          <li key={c.slug} className={c.tone}>
            <Link href={"/" + c.slug}>
              <span className="cpnum" aria-hidden="true">{i}</span>
              <Rings kind={chapterRings[i].kind} labels={chapterRings[i].labels} double={chapterRings[i].double} className="cprings" />
              <span className="cptext">
                <b>{c.formal}</b>
                <span>{c.title}</span>
              </span>
              <span className="cpmeta">
                {seen.includes(c.slug) ? (
                  <>
                    <Check size={15} aria-hidden="true" /> Opened
                  </>
                ) : (
                  <span className="visually-hidden">Rubric {ranges[i]}</span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <Link href="/success-stories" className="teaser">
        <span className="teaser-formulas" aria-hidden="true">
          NaCl H<sub>2</sub>O CO<sub>2</sub> Cu
        </span>
        <span className="teaser-text">
          <b>Success stories</b>
          <span>Six real compounds, from table salt to copper wire.</span>
        </span>
        <ArrowRight size={22} aria-hidden="true" />
      </Link>
    </section>
  );
}
