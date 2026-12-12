"use client";
import { useState } from "react";
import { Viewer3D } from "./Viewer3D";
import { molecules, rockSalt, fcc, LATTICE, SHELLS } from "@/data/models";
import { element } from "@/lib/chemistry";
import { Formula } from "./Identity";

const ions = [
  { s: "Na", ion: "Na⁺", change: -1, noble: "Ne", why: "Sodium has one electron in its outer shell. Losing it uncovers the full shell underneath." },
  { s: "Mg", ion: "Mg²⁺", change: -2, noble: "Ne", why: "Magnesium has two outer electrons. Losing both leaves the full second shell." },
  { s: "Cl", ion: "Cl⁻", change: 1, noble: "Ar", why: "Chlorine has seven outer electrons. Gaining one completes the octet." },
  { s: "O", ion: "O²⁻", change: 2, noble: "Ne", why: "Oxygen has six outer electrons. Gaining two completes the octet." },
];

/** Octet chapter: pick an element, predict gain or loss, then compare shells before and after. */
export function OctetLab({ print = false }: { print?: boolean }) {
  const [pick, setPick] = useState(0),
    [guess, setGuess] = useState<"gain" | "lose" | null>(null);
  const it = ions[pick],
    before = SHELLS[it.s],
    after =
      it.change < 0
        ? before.slice(0, -1)
        : [...before.slice(0, -1), before[before.length - 1] + it.change];
  const right = guess && (guess === "lose") === it.change < 0;
  return (
    <div className="octetlab">
      {!print && (
        <div className="octetpick" role="group" aria-label="Choose an element">
          {ions.map((x, i) => (
            <button
              key={x.s}
              aria-pressed={i === pick}
              onClick={() => {
                setPick(i);
                setGuess(null);
              }}
            >
              {element(x.s).name}
            </button>
          ))}
        </div>
      )}
      {!print && (
        <div className="octetq">
          <p>
            <b>Predict:</b> does {element(it.s).name} gain or lose electrons to
            reach a full outer shell?
          </p>
          <div role="group" aria-label="Your prediction">
            <button aria-pressed={guess === "lose"} onClick={() => setGuess("lose")}>
              Lose
            </button>
            <button aria-pressed={guess === "gain"} onClick={() => setGuess("gain")}>
              Gain
            </button>
          </div>
          <p aria-live="polite" className="octetverdict">
            {guess
              ? (right ? "Right. " : "Not quite. ") +
                it.why
              : "Choose an answer to see the shells change."}
          </p>
        </div>
      )}
      <div className="octetpair">
        <Viewer3D
          shell={it.s}
          counts={before}
          print={print}
          label={"Shell model of a neutral " + element(it.s).name + " atom"}
          fallback={<span className="v3big">{it.s}</span>}
        />
        {guess || print ? (
          <Viewer3D
            shell={it.ion}
            counts={after}
            print={print}
            label={"Shell model of the " + it.ion + " ion"}
            fallback={<span className="v3big">{it.ion}</span>}
          />
        ) : (
          <div className="iontbd" aria-label={"The ion is hidden until you predict"}>
            <span>{it.s} → ?</span>
            <small>Predict to see the ion</small>
          </div>
        )}
      </div>
      <div className="tablescroll" tabIndex={0} role="region" aria-label="Before and after table">
      <table className="octettable">
        <caption>Before and after: every ion ends with a noble-gas arrangement</caption>
        <thead>
          <tr>
            <th scope="col">Atom</th>
            <th scope="col">Shells</th>
            <th scope="col">Change</th>
            <th scope="col">Ion</th>
            <th scope="col">Shells</th>
            <th scope="col">Same as</th>
          </tr>
        </thead>
        <tbody>
          {ions.map((x) => {
            const b = SHELLS[x.s],
              a =
                x.change < 0
                  ? b.slice(0, -1)
                  : [...b.slice(0, -1), b[b.length - 1] + x.change];
            return (
              <tr key={x.s}>
                <th scope="row">{x.s}</th>
                <td>{b.join(", ")}</td>
                <td>
                  {x.change < 0 ? "loses " + -x.change : "gains " + x.change} e⁻
                </td>
                <td>{x.ion}</td>
                <td>{a.join(", ")}</td>
                <td>{x.noble}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
}

const explorer = ["h2o", "co2", "h2", "o2", "n2"] as const;
/** Covalent chapter: rotatable molecules with ball-and-stick and space-filling views. */
export function MoleculeExplorer({ print = false, start = "h2o" }: { print?: boolean; start?: (typeof explorer)[number] }) {
  const [id, setId] = useState<(typeof explorer)[number]>(start);
  const m = molecules[id];
  return (
    <div className="molexplorer">
      {!print && (
        <div className="moltabs" role="group" aria-label="Choose a molecule">
          {explorer.map((k) => (
            <button key={k} aria-pressed={k === id} onClick={() => setId(k)}>
              <Formula f={molecules[k].formula.replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080))} />
              <small>{molecules[k].name}</small>
            </button>
          ))}
        </div>
      )}
      <Viewer3D
        model={m}
        styles
        print={print}
        label={"3D model of " + m.name + ", " + m.formula}
        fallback={<span className="v3big"><Formula f={m.formula.replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080))} /></span>}
      />
      <dl className="molfacts">
        <div>
          <dt>Shape</dt>
          <dd>{m.geometry}</dd>
        </div>
        <div>
          <dt>Bonds</dt>
          <dd>
            {m.bonds.map((b) => ["single", "double", "triple"][b[2] - 1]).join(" + ")}
          </dd>
        </div>
        <div>
          <dt>Lone pairs</dt>
          <dd>{Object.values(m.lonePairs ?? {}).reduce((a, b) => a + b, 0)}</dd>
        </div>
      </dl>
    </div>
  );
}

const salt = rockSalt("Na", "Cl", LATTICE.NaCl, 3);
export function SaltCrystal({ print = false }: { print?: boolean }) {
  return (
    <Viewer3D
      model={salt}
      print={print}
      className="crystal"
      label="Rotatable sodium chloride crystal lattice"
      pickHint="Tap or click another ion to see its neighbors."
      fallback={<span className="v3big">NaCl</span>}
    />
  );
}
const copper = fcc("Cu", LATTICE.Cu, 2);
export function CopperLattice({ print = false }: { print?: boolean }) {
  return (
    <Viewer3D
      model={copper}
      print={print}
      className="crystal"
      label="Rotatable copper lattice with a sea of delocalized electrons"
      fallback={<span className="v3big">Cu</span>}
    />
  );
}

/** Home hero: the app's most famous couple, as a rotatable molecule. */
export function HeroMolecule({ fallback }: { fallback: React.ReactNode }) {
  return (
    <Viewer3D
      model={molecules.h2o}
      className="onstage hero3d"
      defer
      label="Rotatable 3D water molecule: one oxygen sharing a pair with each of two hydrogens"
      fallback={fallback}
    />
  );
}

const storyModels: Record<string, () => import("@/data/models").Model> = {
  NaCl: () => rockSalt("Na", "Cl", LATTICE.NaCl, 3),
  H2O: () => molecules.h2o,
  CO2: () => molecules.co2,
  N2: () => molecules.n2,
  Cu: () => fcc("Cu", LATTICE.Cu, 2),
};
/** Couples Who Made It: each couple's portrait is its structure. */
export function StoryModel({ f, print = false }: { f: string; print?: boolean }) {
  const make = storyModels[f];
  if (!make || print) return null;
  const m = make();
  return (
    <Viewer3D
      model={m}
      className="storymodel"
      label={"3D model of " + f}
      fallback={<span className="v3big"><Formula f={f} /></span>}
    />
  );
}
