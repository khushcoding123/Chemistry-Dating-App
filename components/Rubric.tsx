"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { read, save } from "@/lib/storage";
import { chapters } from "@/data/chapters";
import { lessons, rubricId } from "@/content";
import { Formula } from "./Identity";
const formulaOf: Record<string, string> = {
  nacl: "NaCl",
  mgcl2: "MgCl2",
  h2o: "H2O",
  co2: "CO2",
};
const categories = [...chapters.map((c) => c.formal), "Neatness & Grammar"];
const maxima = [5, 5, 5, 4, 5, 5, 3],
  bonuses = [
    "Class time used wisely",
    "Self-evaluation completed",
    "Sources included",
  ];
const levels = ["", "Incorrectly", "Loosely", "Partially", "Majority", "Fully"];
const defaults = () => Array(10).fill(0) as number[];
export function PrintButton() {
  return (
    <button className="primary controlonly" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
export function Rubric({ print = false }: { print?: boolean }) {
  const [scores, S] = useState(defaults),
    [status, T] = useState("");
  useEffect(() => {
    const v = read<number[]>("rubric", defaults());
    if (Array.isArray(v) && v.length === 10)
      S(
        v.map((n, i) =>
          Number.isInteger(n) && n >= 0 && n <= (maxima[i] ?? 1) ? n : 0,
        ),
      );
  }, []);
  function pick(i: number, v: number) {
    const next = [...scores];
    next[i] = scores[i] === v ? 0 : v;
    S(next);
    save("rubric", next);
  }
  const subtotal = scores.slice(0, 7).reduce((a, b) => a + b, 0),
    total = scores.reduce((a, b) => a + b, 0);
  async function exportDoc(file: File) {
    try {
      const { unzipSync, zipSync, strFromU8, strToU8 } = await import("fflate");
      const zip = unzipSync(new Uint8Array(await file.arrayBuffer()));
      const doc = new DOMParser().parseFromString(
        strFromU8(zip["word/document.xml"]),
        "application/xml",
      );
      const ns = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
      const tables = [...doc.getElementsByTagNameNS(ns, "tbl")];
      const tbl = tables.find(
        (t) =>
          t.textContent?.includes("Octet") &&
          t.textContent?.includes("Neatness") &&
          t.textContent?.includes("Component"),
      );
      if (!tbl) throw Error();
      const rows = [...tbl.children].filter((x) => x.localName === "tr");
      const header = rows.find((r) => r.textContent?.includes("Component"));
      if (!header) throw Error();
      const cols = [...header.children]
        .filter((x) => x.localName === "tc")
        .map((x) => x.textContent?.trim());
      const keys = [
        "Octet",
        "Ionic",
        "Covalent",
        "Metallic",
        "Electronegativity",
        "Names",
        "Neatness",
      ];
      for (let i = 0; i < 7; i++) {
        const row = rows.find((r) =>
          [...r.children]
            .find((x) => x.localName === "tc")
            ?.textContent?.trim()
            .startsWith(keys[i]),
        );
        if (!row) throw Error();
        const cells = [...row.children].filter((x) => x.localName === "tc");
        const at = cols.indexOf(String(scores[i]));
        if (at < 0) continue;
        const cell = cells[at];
        if (!cell) throw Error();
        for (const r of cell.getElementsByTagNameNS(ns, "r")) {
          let pr = r.getElementsByTagNameNS(ns, "rPr")[0];
          if (!pr) {
            pr = doc.createElementNS(ns, "w:rPr");
            r.prepend(pr);
          }
          const hl = doc.createElementNS(ns, "w:highlight");
          hl.setAttributeNS(ns, "w:val", "yellow");
          pr.append(hl);
        }
      }
      zip["word/document.xml"] = strToU8(
        new XMLSerializer().serializeToString(doc),
      );
      const bytes = zipSync(zip);
      const href = URL.createObjectURL(
        new Blob([new Uint8Array(bytes)], {
          type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        }),
      );
      const a = document.createElement("a");
      a.href = href;
      a.download = "Chemical bonding rubric - self-evaluation.docx";
      a.click();
      setTimeout(() => URL.revokeObjectURL(href), 5000);
      T("Downloaded a copy with your selected scores highlighted.");
    } catch {
      T(
        "Choose the original Chemical bonding project and rubric Word document.",
      );
    }
  }
  return (
    <section>
      <div className="pagehead">
        {print ? <h2>Self-evaluation</h2> : <h1>Self-evaluation</h1>}
        <p>
          Review the evidence and select the level you earned in each category.
          Your choices are saved in this browser.
        </p>
      </div>
      <div className="rubriclayout">
        <ol className="criteria" aria-label="Rubric categories">
          {categories.map((cat, i) => {
            const opts = [5, 4, 3, 2, 1].filter((n) => n <= maxima[i]);
            return (
              <li key={cat} className="criterion">
                <div className="crit-head">
                  <h2>{cat}</h2>
                  <span className="crit-score">
                    <span className={scores[i] ? "" : "unset"}>{scores[i]}</span>
                    <small> / {maxima[i]}</small>
                  </span>
                </div>
                <div className="evidlinks" aria-label={"Evidence for " + cat}>
                  <span className="evlabel">Evidence</span>
                  {i < 6 ? (
                    lessons[i].map((l) => (
                      <Link
                        key={l.id}
                        href={"/" + chapters[i].slug + "#" + l.id}
                        title={l.title}
                      >
                        {rubricId(l.id)}
                        {l.id.includes("-") ? (
                          <>
                            {" "}
                            <Formula f={formulaOf[l.id.split("-")[1]]} />
                          </>
                        ) : (
                          ""
                        )}
                      </Link>
                    ))
                  ) : (
                    <Link href="/">Whole project</Link>
                  )}
                </div>
                <div
                  className="levels"
                  role="group"
                  aria-label={cat + " level"}
                  style={{ "--n": opts.length } as React.CSSProperties}
                >
                  {opts.map((n) => (
                    <button
                      key={n}
                      className="score"
                      aria-pressed={scores[i] === n}
                      onClick={() => pick(i, n)}
                    >
                      <b>{n}</b>
                      <span>
                        {i === 6
                          ? ["", "Many errors", "Some errors", "Organized"][n]
                          : n === maxima[i]
                            ? "Fully"
                            : levels[n]}
                      </span>
                      <span className="visually-hidden">
                        {", " + cat + ", out of " + maxima[i]}
                      </span>
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
        <aside className="tally" aria-label="Score summary">
          <p className="tally-total" aria-live="polite">
            <b>{total}</b>
            <span>/ 35</span>
          </p>
          <p className="tally-sub">
            Categories {subtotal} / 32, bonus {total - subtotal} / 3
          </p>
          <div className="bonuses">
            {bonuses.map((b, i) => (
              <label className="bonus" key={b}>
                <input
                  type="checkbox"
                  checked={scores[7 + i] === 1}
                  onChange={() => pick(7 + i, 1)}
                />
                {b} (+1)
              </label>
            ))}
          </div>
          {!print && (
            <div className="docx">
              <p className="docx-title">Highlight my original rubric</p>
              <label className="filepick">
                Choose the .docx file
                <input
                  className="visually-hidden"
                  type="file"
                  accept=".docx"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void exportDoc(f);
                    e.target.value = "";
                  }}
                />
              </label>
              <small>
                The file stays on your device. Select your scores first.
              </small>
              <output>{status}</output>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
