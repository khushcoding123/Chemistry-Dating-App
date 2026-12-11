"use client";
import { useState } from "react";
import { Lightbulb, Zap } from "lucide-react";
import {
  cations,
  anions,
  prefixes,
  ionString,
  pretty,
  formulaFromIons,
  nameIonic,
  nameMolecular,
  element,
} from "@/lib/chemistry";
import { Formula } from "./Identity";
const ionicModes = ["Solid", "Apply force", "Melt / dissolve"];
const metalModes = ["Solid", "Hammer", "Connect battery", "Heat one side"];
const descriptions = [
  [
    "The ions vibrate around fixed sites. Solid salt does not conduct.",
    "Like charges line up across the shift. Repulsion opens a crack.",
    "Mobile ions carry charge through a melt or a solution.",
  ],
  [
    "Positive cores remain embedded in delocalized electrons.",
    "Layers slide while the electron sea keeps the metal bonded.",
    "Electrons drift through the solid and carry current.",
    "Mobile electrons transport thermal energy away from the hot region.",
  ],
];
export function Lattice({
  metal = false,
  print = false,
}: {
  metal?: boolean;
  print?: boolean;
}) {
  const [mode, M] = useState(0),
    [neighbors, N] = useState(false);
  const names = metal ? metalModes : ionicModes;
  return (
    <section className="model">
      <h3>{metal ? "Copper electron sea" : "Salt lattice"}</h3>
      {!print && (
        <div className="controls">
          {names.map((s, i) => (
            <button key={s} aria-pressed={mode === i} onClick={() => M(i)}>
              {s}
            </button>
          ))}
        </div>
      )}
      <svg
        viewBox="0 0 322 210"
        className={"lattice mode" + mode + (metal ? " sea" : " salt")}
        role="img"
        aria-label={descriptions[+metal][mode]}
      >
        <rect
          width="322"
          height="210"
          rx="12"
          fill={mode === 3 ? "#ffe0bc" : "#f6f2fc"}
        />
        {Array.from({ length: metal ? 30 : 36 }, (_, i) => {
          const row = Math.floor(i / 6),
            col = i % 6,
            pos = (row + col) % 2 === 0,
            isPos = metal || pos;
          let x = 31 + col * 44 + (mode === 1 && row < 3 ? 34 : 0),
            y = 22 + row * (metal ? 39 : 33);
          if (!metal && mode === 2) {
            x += Math.sin(i * 27) * 11;
            y += Math.cos(i * 37) * 9;
          }
          if (!metal && mode === 1 && row >= 3) y += 5;
          const marked =
            neighbors &&
            !metal &&
            mode === 0 &&
            Math.abs(row - 2) + Math.abs(col - 2) <= 1;
          return (
            <g
              key={i}
              style={{ transform: `translate(${x}px,${y}px)` }}
              className="ion"
            >
              <circle
                r={metal ? 11 : isPos ? 8 : 14}
                fill={metal ? "#fac36d" : isPos ? "#c6daff" : "#ffd3d4"}
                stroke={
                  marked
                    ? "#17112b"
                    : metal
                      ? "#956020"
                      : isPos
                        ? "#3563af"
                        : "#ba525e"
                }
                strokeWidth={marked ? 3 : 1}
              />
              <text y="4" textAnchor="middle" fontSize="14">
                {isPos ? "+" : "−"}
              </text>
            </g>
          );
        })}
        {metal &&
          Array.from({ length: 60 }, (_, i) => (
            <circle
              key={i}
              className="mobileelectron"
              style={{ animationDelay: (i % 13) * -0.35 + "s" }}
              r="2.3"
              cx={12 + ((i * 73) % 295)}
              cy={7 + ((i * 61) % 194)}
              fill="#743eac"
            />
          ))}
        {!metal && mode === 1 && (
          <path
            d="M8 108l40 -4 21 6 41 -7 29 7 36 -6 29 7 35 -9 40 5 35 -4"
            fill="none"
            stroke="#ad334e"
            strokeWidth="3"
          />
        )}
        {metal && mode === 2 && (
          <text x="250" y="202">
            e⁻ →
          </text>
        )}
      </svg>
      <p aria-live="polite">
        <Lightbulb size={16} /> {descriptions[+metal][mode]}
      </p>
      {!metal && (
        <>
          <label className="controlonly">
            <input
              type="checkbox"
              checked={neighbors}
              onChange={(e) => N(e.target.checked)}
            />{" "}
            Show nearest neighbors
          </label>
          {(neighbors || print) && (
            <p>
              Four neighbors in this slice, plus one in front and one behind,
              give six.
            </p>
          )}
        </>
      )}
      {print && (
        <ul>
          {descriptions[+metal].slice(1).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
export function HeatToggle() {
  const [heat, H] = useState(25);
  return (
    <div className="model">
      <h3>Heat the water</h3>
      <svg
        viewBox="0 0 300 140"
        role="img"
        aria-label="Eight intact, bent water molecules move farther apart as heat is added"
      >
        {Array.from({ length: 8 }, (_, i) => {
          const x = 150 + ((i % 4) - 1.5) * (26 + heat * 0.52),
            y = 65 + (Math.floor(i / 4) - 0.5) * (25 + heat * 0.43);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i * 61})`}>
              <path
                d="M-8 6L0 0L8 6"
                fill="none"
                stroke="#322840"
                strokeWidth="2"
              />
              <circle r="5" fill="#7c3aed" />
              <circle cx="-8" cy="6" r="3" fill="#54aed7" />
              <circle cx="8" cy="6" r="3" fill="#54aed7" />
            </g>
          );
        })}
      </svg>
      <label>
        Heat{" "}
        <input
          type="range"
          min="0"
          max="100"
          value={heat}
          onChange={(e) => H(+e.target.value)}
        />
      </label>
      <p>Increasing separation leaves both O–H bonds intact.</p>
    </div>
  );
}
export function CrissCross({ print = false }: { print?: boolean }) {
  const [step, S] = useState(0);
  const steps = [
    "Write Al³⁺ and O²⁻ with their charges.",
    "Use two Al ions and three O ions → Al₂O₃.",
    "Reduce to the smallest ratio. For Mg²⁺ and O²⁻, Mg₂O₂ reduces to MgO.",
    "Check the sum. 2(+3) + 3(−2) = 0.",
  ];
  return (
    <div className="model">
      <h3>Balance the charges</h3>
      {print ? (
        <ol>
          {steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      ) : (
        <>
          <p aria-live="polite">
            {step + 1} / 4 · {steps[step]}
          </p>
          <button onClick={() => S((step + 1) % 4)}>
            {step === 3 ? "Replay" : "Next step"} →
          </button>
        </>
      )}
    </div>
  );
}
const quiz = [
  ["FeCl3", "iron(III) chloride", "Three chloride ions require iron(III)."],
  ["CO", "carbon monoxide", "Drop the final o from mono before oxide."],
  ["Ca(NO3)2", "calcium nitrate", "The nitrate ion keeps its name."],
  [
    "N2O4",
    "dinitrogen tetroxide",
    "Count both nitrogen atoms and all four oxygen atoms.",
  ],
  ["MgCl2", "magnesium chloride", "Ionic names omit counting prefixes."],
];
export function NameBuilder() {
  const [m, M] = useState("Ionic"),
    [ci, C] = useState(0),
    [ai, A] = useState(0),
    [s, S] = useState("C"),
    [t, T] = useState("O"),
    [n, N] = useState(1),
    [k, K] = useState(2),
    [q, Q] = useState(0),
    [answer, Ans] = useState(""),
    [feedback, F] = useState("");
  const c = cations[ci],
    a = anions[ai],
    ionic = m === "Ionic",
    formula = ionic
      ? formulaFromIons(c, a)
      : s + (n > 1 ? n : "") + t + (k > 1 ? k : ""),
    name = ionic ? nameIonic(c, a) : nameMolecular(s, n, t, k);
  function ask() {
    Q((q + 1 + Math.floor(Math.random() * (quiz.length - 1))) % quiz.length);
    Ans("");
    F("");
    M("Quiz me");
  }
  function normalized(v: string) {
    return v
      .toLowerCase()
      .trim()
      .replace(/\s*\(\s*/g, "(")
      .replace(/\s*\)\s*/g, ") ")
      .replace(/\s+/g, " ");
  }
  return (
    <section className="panel">
      <h2>Name builder</h2>
      <div className="controls">
        {["Ionic", "Molecular", "Quiz me"].map((x) => (
          <button
            key={x}
            aria-pressed={m === x}
            onClick={() => (x === "Quiz me" ? ask() : M(x))}
          >
            {x}
          </button>
        ))}
      </div>
      {m === "Quiz me" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            F(
              normalized(answer) === normalized(quiz[q][1])
                ? "Correct! " + quiz[q][1]
                : "Try again. " + quiz[q][2],
            );
          }}
        >
          <h3>
            Name <Formula f={quiz[q][0]} />
          </h3>
          <label>
            Your answer
            <input
              value={answer}
              onChange={(e) => Ans(e.target.value)}
              required
            />
          </label>
          <div className="controls">
            <button>Check answer</button>
            <button type="button" onClick={ask}>
              New formula
            </button>
          </div>
          <output>{feedback}</output>
        </form>
      ) : (
        <>
          {ionic ? (
            <div className="pickers">
              {(
                [
                  [cations, ci, C, "Cation"],
                  [anions, ai, A, "Anion"],
                ] as const
              ).map(([list, v, set, label]) => (
                <label key={label}>
                  {label}
                  <select value={v} onChange={(e) => set(+e.target.value)}>
                    {list.map((i, j) => (
                      <option key={j} value={j}>
                        {pretty(ionString(i))} · {i.name}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          ) : (
            <div className="pickers">
              {(
                [
                  [s, S, n, N, ["C", "N", "P", "S", "B"], "First"],
                  [t, T, k, K, ["O", "F", "Cl", "S", "N"], "Second"],
                ] as const
              ).map(([sel, set, count, setCount, options, label]) => (
                <div key={label}>
                  <label>
                    {label} element
                    <select value={sel} onChange={(e) => set(e.target.value)}>
                      {options.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Atom count
                    <select
                      value={count}
                      onChange={(e) => setCount(+e.target.value)}
                    >
                      {prefixes.slice(1).map((_, i) => (
                        <option key={i}>{i + 1}</option>
                      ))}
                    </select>
                  </label>
                </div>
              ))}
            </div>
          )}
          <div className="readout" aria-live="polite">
            {!ionic && s === t ? (
              "Choose two different elements for a binary compound."
            ) : (
              <>
                <h3>
                  <Formula f={formula} /> · {name}
                </h3>
                <p>
                  {(ionic
                    ? [
                        c.poly ? "Polyatomic cation first" : "Cation first",
                        a.poly ? "Anion keeps its name" : "Anion ends in -ide",
                        c.variable ? "Roman numeral for charge" : "",
                        formula.includes("(")
                          ? "Parentheses group repeated ions"
                          : "",
                      ]
                    : [
                        n === 1
                          ? "No mono- on first element"
                          : "Prefix on first element",
                        "Prefix + -ide on second",
                        t === "O" && /[ao]$/.test(prefixes[k])
                          ? "Vowel drop"
                          : "",
                      ]
                  )
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </>
            )}
          </div>
        </>
      )}
    </section>
  );
}
