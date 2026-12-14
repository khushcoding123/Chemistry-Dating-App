import { cations, anions } from "./chemistry";
import {
  molecules,
  rockSalt,
  fcc,
  ionRatio,
  LATTICE,
  type Model,
} from "../data/models";

export type PairOutcome = {
  /** "example": a real compound we can show; "several": more than one real compound, none singled out; "none": no compound expected. */
  status: "example" | "several" | "none";
  name?: string;
  formula?: string;
  model?: Model;
  ratio?: string;
  why: string;
  others?: string;
};

const key = (a: string, b: string) => [a, b].sort().join("+");

const covalent: Record<string, Omit<PairOutcome, "status"> & { m?: string }> = {
  [key("H", "O")]: { name: "water", formula: "H₂O", m: "h2o", ratio: "2 H : 1 O", why: "Oxygen needs two more electrons, each hydrogen one, so oxygen shares a pair with each of two hydrogens.", others: "Hydrogen peroxide, H₂O₂, also exists." },
  [key("C", "O")]: { name: "carbon dioxide", formula: "CO₂", m: "co2", ratio: "1 C : 2 O", why: "Carbon shares two pairs with each oxygen, so every atom reaches eight.", others: "Carbon monoxide, CO, is another real compound of the same two elements." },
  [key("H", "Cl")]: { name: "hydrogen chloride", formula: "HCl", m: "hcl", ratio: "1 : 1", why: "Each atom needs one electron, so they share one pair." },
  [key("H", "F")]: { name: "hydrogen fluoride", formula: "HF", m: "hf", ratio: "1 : 1", why: "Each atom needs one electron, so they share one pair." },
  [key("C", "H")]: { name: "methane", formula: "CH₄", m: "ch4", ratio: "1 C : 4 H", why: "Carbon needs four electrons, so it shares a pair with each of four hydrogens.", others: "Carbon and hydrogen form thousands of hydrocarbons; methane is the simplest." },
  [key("H", "N")]: { name: "ammonia", formula: "NH₃", m: "nh3", ratio: "1 N : 3 H", why: "Nitrogen needs three electrons, so it shares a pair with each of three hydrogens." },
  [key("C", "Cl")]: { name: "carbon tetrachloride", formula: "CCl₄", ratio: "1 C : 4 Cl", why: "Carbon shares one pair with each of four chlorines." },
  [key("H", "S")]: { name: "hydrogen sulfide", formula: "H₂S", ratio: "2 H : 1 S", why: "Like water: sulfur shares a pair with each of two hydrogens." },
  [key("N", "O")]: { why: "Nitrogen and oxygen form several molecules.", others: "NO, NO₂, N₂O and N₂O₄ all exist." },
  [key("S", "O")]: { why: "Sulfur and oxygen form more than one molecule.", others: "SO₂ and SO₃ are both common." },
  [key("P", "Cl")]: { why: "Phosphorus and chlorine form more than one molecule.", others: "PCl₃ follows the octet rule; PCl₅ is an expanded octet." },
  [key("P", "O")]: { why: "Phosphorus oxides have more than one formula.", others: "P₄O₆ and P₄O₁₀." },
  [key("B", "C")]: { name: "boron carbide", formula: "B₄C", ratio: "about 4 B : 1 C", why: "Boron and carbon share electrons in a continuous covalent network, not separate molecules. Boron carbide is one of the hardest materials known." },
  [key("H", "Br")]: { name: "hydrogen bromide", formula: "HBr", ratio: "1 : 1", why: "Each atom needs one electron, so they share one pair." },
  [key("H", "I")]: { name: "hydrogen iodide", formula: "HI", ratio: "1 : 1", why: "Each atom needs one electron, so they share one pair." },
  [key("Si", "O")]: { name: "silicon dioxide (sand, quartz)", formula: "SiO₂", ratio: "1 Si : 2 O", why: "Each silicon shares pairs with four oxygens, building one giant network instead of small molecules." },
  [key("Si", "H")]: { name: "silane", formula: "SiH₄", ratio: "1 Si : 4 H", why: "Like methane: silicon shares a pair with each of four hydrogens." },
  [key("Si", "Cl")]: { name: "silicon tetrachloride", formula: "SiCl₄", ratio: "1 Si : 4 Cl", why: "Silicon shares one pair with each of four chlorines." },
  [key("Si", "F")]: { name: "silicon tetrafluoride", formula: "SiF₄", ratio: "1 Si : 4 F", why: "Silicon shares one pair with each of four fluorines." },
  [key("C", "F")]: { name: "carbon tetrafluoride", formula: "CF₄", ratio: "1 C : 4 F", why: "Carbon shares one pair with each of four fluorines." },
  [key("C", "S")]: { name: "carbon disulfide", formula: "CS₂", ratio: "1 C : 2 S", why: "Like CO₂: carbon shares two pairs with each sulfur." },
  [key("P", "H")]: { name: "phosphine", formula: "PH₃", ratio: "1 P : 3 H", why: "Like ammonia: phosphorus shares a pair with each of three hydrogens." },
  [key("B", "F")]: { name: "boron trifluoride", formula: "BF₃", ratio: "1 B : 3 F", why: "Boron shares one pair with each fluorine and is left with six electrons, a known octet exception." },
};

const rockSaltPairs: Record<string, [string, string, number, string]> = {
  [key("Na", "Cl")]: ["Na", "Cl", LATTICE.NaCl, "sodium chloride"],
  [key("K", "Cl")]: ["K", "Cl", LATTICE.KCl, "potassium chloride"],
  [key("Na", "F")]: ["Na", "F", LATTICE.NaF, "sodium fluoride"],
  [key("Mg", "O")]: ["Mg", "O", LATTICE.MgO, "magnesium oxide"],
  [key("Ca", "O")]: ["Ca", "O", LATTICE.CaO, "calcium oxide"],
};

export function outcome(a: string, b: string, kind: string): PairOutcome {
  const k = key(a, b);
  if (kind === "not-looking")
    return { status: "none", why: "A noble gas already has a full outer shell, so no ordinary compound forms here." };
  if (kind === "metallic") {
    const m = fcc("Cu", LATTICE.Cu, 2);
    return {
      status: "example",
      name: "metallic bonding (modelled with copper)",
      formula: "Cu",
      model: m,
      why: "Metal atoms release valence electrons into a shared sea that holds the cations together. Two different metals can mix into an alloy held by the same kind of bonding.",
      others: "The model shows pure copper, one metal, as an illustration.",
    };
  }
  if (rockSaltPairs[k]) {
    const [c, an, aC, name] = rockSaltPairs[k];
    const m = rockSalt(c, an, aC, 3);
    const q = cations.find((x) => x.symbol === c)!.charge;
    m.atoms.forEach((x) => (x.charge = x.el === c ? q : -q));
    return {
      status: "example",
      name,
      formula: m.formula,
      model: m,
      ratio: "1 : 1",
      why: `${c} gives ${q === 1 ? "one electron" : "two electrons"} to ${an}. The opposite charges attract, and that attraction, repeated in every direction, is the ionic bond.`,
    };
  }
  const metal = cations.filter((x) => !x.poly && (x.symbol === a || x.symbol === b));
  const non = anions.find((x) => !x.poly && (x.symbol === a || x.symbol === b));
  if (metal.length && (a === "H" || b === "H")) {
    const c = metal[0];
    const m = ionRatio(c.symbol, c.charge, "H", -1);
    return {
      status: "example",
      formula: sub(m.formula),
      model: m,
      ratio: ratioText(m),
      why: `A reactive metal can give electrons to hydrogen, making the hydride ion H⁻. ${ratioText(m)} balances the charge.`,
    };
  }
  if (kind === "ionic" || (metal.length && non)) {
    if (metal.length && non) {
      const opts = metal.map((c) => ionRatio(c.symbol, c.charge, non.symbol, non.charge));
      if (opts.length > 1)
        return {
          status: "several",
          why: `${metal[0].symbol} forms more than one ion (${metal.map((c) => "+" + c.charge).join(" or ")}), so more than one compound is possible.`,
          others: opts.map((m) => sub(m.formula)).join(" and "),
          model: opts[opts.length - 1],
        };
      const m = opts[0];
      return {
        status: "example",
        formula: sub(m.formula),
        model: m,
        ratio: ratioText(m),
        why: `The charges must cancel: ${ratioText(m)} makes the total charge zero.`,
      };
    }
    return {
      status: "several",
      why: "The electronegativity gap is large, but this pair’s compounds (such as carbides or borides) have structures beyond this app.",
      others: "For a classic ionic couple, try Na + Cl or Mg + O.",
    };
  }
  const c = covalent[k];
  if (c) {
    const model = c.m ? molecules[c.m] : undefined;
    return { status: c.formula ? "example" : "several", ...c, model };
  }
  return {
    status: "several",
    why: "These two can share electrons, but the pair alone doesn’t fix one formula; it depends on how many of each atom bond.",
    others: "For a pair with one famous result, try H + O (water), C + O (carbon dioxide) or H + N (ammonia).",
  };
}

const SUB = "₀₁₂₃₄₅₆₇₈₉";
export const sub = (f: string) => f.replace(/\d/g, (d) => SUB[+d]);
function ratioText(m: Model) {
  const counts = new Map<string, number>();
  m.atoms.forEach((x) => counts.set(x.el, (counts.get(x.el) ?? 0) + 1));
  return [...counts].map(([el, n]) => `${n} ${el}`).join(" : ");
}
