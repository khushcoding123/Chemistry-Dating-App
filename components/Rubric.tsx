"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { read, save } from "@/lib/storage";
import { chapters } from "@/data/chapters";
import { lessons, rubricId } from "@/content";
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
        <small className="eyebrow">PROJECT REVIEW</small>
        {print ? <h2>Self-evaluation</h2> : <h1>Self-evaluation</h1>}
        <p>
          Review the evidence and select the level you earned in each category.
          Your choices are saved in this browser.
        </p>
      </div>
      <div className="tablewrap">
        <table>
          <caption>Bonding project · assessment rubric</caption>
          <thead>
            <tr>
              <th scope="col">Category</th>
              {[5, 4, 3, 2, 1].map((n) => (
                <th key={n} scope="col">
                  {n}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, i) => (
              <tr key={cat}>
                <th scope="row">
                  {cat} / {maxima[i]}
                  <div className="evidlinks">
                    {i < 6 ? (
                      lessons[i].map((l) => (
                        <Link
                          key={l.id}
                          href={"/" + chapters[i].slug + "#" + l.id}
                        >
                          {rubricId(l.id)}
                          {l.id.includes("-") ? " · " + l.id.split("-")[1] : ""}
                        </Link>
                      ))
                    ) : (
                      <Link href="/">See project</Link>
                    )}
                  </div>
                </th>
                {[5, 4, 3, 2, 1].map((n) => (
                  <td key={n}>
                    {n <= maxima[i] ? (
                      <button
                        className="score"
                        aria-pressed={scores[i] === n}
                        aria-label={cat + " " + n + " of " + maxima[i]}
                        onClick={() => pick(i, n)}
                      >
                        {scores[i] === n ? "✓ " : ""}
                        {i === 6
                          ? ["", "Many errors", "Some errors", "Organized"][n]
                          : n === maxima[i]
                            ? "Fully"
                            : levels[n]}
                      </button>
                    ) : (
                      "—"
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="panel">
        <h3>Subtotal · {subtotal} / 32</h3>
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
        <h2 aria-live="polite">{total} / 35</h2>
        {!print && (
          <>
            <label>
              Highlight my original rubric (.docx)
              <input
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
          </>
        )}
      </div>
    </section>
  );
}
