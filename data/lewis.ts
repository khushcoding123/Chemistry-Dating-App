/** Trig output can differ in the last bits between Node (SSR) and the browser; rounding keeps hydration stable. */
export const round3 = (n: number) => Math.round(n * 1000) / 1000;
// Coordinates are schematic Lewis positions, not three-dimensional molecular geometry.
export type Atom = {
  symbol: string;
  x: number;
  y: number;
  lone: number;
  single: number;
  owner: "dot" | "cross";
  charge: number;
};
export type Bond = { a: number; b: number; order: number; donated?: boolean };
export type Stage = { atoms: Atom[]; bonds: Bond[]; label: string };
export type Diagram = {
  formula: string;
  name: string;
  total: number;
  stages: Stage[];
  exceptions: number[];
  ionic?: boolean;
  charge?: number;
  caption: string;
};
const atom = (
  symbol: string,
  x: number,
  y: number,
  lone = 0,
  single = 0,
  owner: Atom["owner"] = "cross",
  charge = 0,
): Atom => ({ symbol, x, y, lone, single, owner, charge });
const valence: Record<string, number> = {
  H: 1,
  B: 3,
  C: 4,
  N: 5,
  O: 6,
  F: 7,
  P: 5,
  S: 6,
  Cl: 7,
};
function molecule(
  formula: string,
  name: string,
  total: number,
  center: string,
  ligand: string,
  orders: number[],
  centerLone: number,
  outerLone: number[],
  caption: string,
  angles: number[],
  exceptions: number[] = [],
): Diagram {
  const atoms = [
    atom(center, 0, 0, centerLone, 0, "dot"),
    ...orders.map((_, i) =>
      atom(
        ligand,
        round3(Math.cos((angles[i] * Math.PI) / 180) * 94),
        round3(Math.sin((angles[i] * Math.PI) / 180) * 94),
        outerLone[i],
      ),
    ),
  ];
  const bonds = orders.map((order, i) => ({ a: 0, b: i + 1, order }));
  return {
    formula,
    name,
    total,
    exceptions,
    caption,
    stages: [{ atoms, bonds, label: "Bonded" }],
  };
}
function ionic(mg: boolean): Diagram {
  const n = mg ? 2 : 1;
  const before = [
    atom(mg ? "Mg" : "Na", 0, 0, 0, n, "dot"),
    atom("Cl", 110, 0, 3, 1),
    ...(mg ? [atom("Cl", -110, 0, 3, 1)] : []),
  ];
  return {
    formula: mg ? "MgCl2" : "NaCl",
    name: mg ? "magnesium chloride" : "sodium chloride",
    total: 8 * n,
    ionic: true,
    exceptions: [],
    caption: mg
      ? "One magnesium electron goes to each chlorine. The charges are +2, −1 and −1."
      : "Sodium transfers one electron to chlorine. A positive sodium ion and a chloride ion with eight dots remain.",
    stages: [
      { atoms: before, bonds: [], label: "Before transfer" },
      {
        atoms: before.map((a, i) => ({
          ...a,
          lone: i ? 4 : 0,
          single: 0,
          charge: i ? -1 : n,
        })),
        bonds: [],
        label: "After transfer",
      },
    ],
  };
}
export const diagrams: Record<string, Diagram> = {
  nacl: ionic(false),
  mgcl2: ionic(true),
  h2o: molecule(
    "H2O",
    "water",
    8,
    "O",
    "H",
    [1, 1],
    2,
    [0, 0],
    "Oxygen shares a pair with each hydrogen and retains two lone pairs.",
    [37, 143],
  ),
  co2: molecule(
    "CO2",
    "carbon dioxide",
    16,
    "C",
    "O",
    [2, 2],
    0,
    [2, 2],
    "Carbon shares two pairs with each oxygen. Both oxygens keep two lone pairs.",
    [0, 180],
  ),
  n2: molecule(
    "N2",
    "nitrogen",
    10,
    "N",
    "N",
    [3],
    1,
    [1],
    "Three shared pairs and one lone pair per nitrogen.",
    [0],
  ),
  hcl: molecule(
    "HCl",
    "hydrogen chloride",
    8,
    "H",
    "Cl",
    [1],
    0,
    [3],
    "A shared pair and three lone pairs on chlorine.",
    [0],
  ),
  cl2: molecule(
    "Cl2",
    "chlorine",
    14,
    "Cl",
    "Cl",
    [1],
    3,
    [3],
    "One shared pair and three lone pairs on each chlorine.",
    [0],
  ),
  nh3: molecule(
    "NH3",
    "ammonia",
    8,
    "N",
    "H",
    [1, 1, 1],
    1,
    [0, 0, 0],
    "Nitrogen has three bonding pairs and one available lone pair.",
    [0, 90, 180],
  ),
  nh4: molecule(
    "NH4^+",
    "ammonium",
    8,
    "N",
    "H",
    [1, 1, 1, 1],
    0,
    [0, 0, 0, 0],
    "Nitrogen donates its lone pair to a proton. All four bonds in the product are equivalent.",
    [0, 90, 180, 270],
  ),
  co: molecule(
    "CO",
    "carbon monoxide",
    10,
    "C",
    "O",
    [3],
    1,
    [1],
    "A triple bond and a lone pair on each atom give both atoms octets.",
    [0],
  ),
  bf3: molecule(
    "BF3",
    "boron trifluoride",
    24,
    "B",
    "F",
    [1, 1, 1],
    0,
    [3, 3, 3],
    "Boron counts six electrons in three bonds.",
    [-90, 30, 150],
    [0],
  ),
  pcl5: molecule(
    "PCl5",
    "phosphorus pentachloride",
    40,
    "P",
    "Cl",
    [1, 1, 1, 1, 1],
    0,
    [3, 3, 3, 3, 3],
    "Five bonds place ten electrons around phosphorus.",
    [-90, -18, 54, 126, 198],
    [0],
  ),
  sf6: molecule(
    "SF6",
    "sulfur hexafluoride",
    48,
    "S",
    "F",
    [1, 1, 1, 1, 1, 1],
    0,
    [3, 3, 3, 3, 3, 3],
    "Six bonds place twelve electrons around sulfur.",
    [0, 60, 120, 180, 240, 300],
    [0],
  ),
  no2: molecule(
    "NO2",
    "nitrogen dioxide",
    17,
    "N",
    "O",
    [2, 1],
    0,
    [2, 3],
    "One resonance form has an unpaired electron on nitrogen and a negative charge on the singly bonded oxygen.",
    [30, 150],
    [0],
  ),
};
const ammonium = diagrams.nh4;
ammonium.charge = 1;
ammonium.stages[0].bonds[3].donated = true;
ammonium.stages.unshift({
  label: "Ammonia + proton",
  atoms: [
    ...diagrams.nh3.stages[0].atoms,
    atom("H", 0, -100, 0, 0, "cross", 1),
  ],
  bonds: diagrams.nh3.stages[0].bonds,
});
diagrams.no2.stages[0].atoms[0].single = 1;
diagrams.no2.stages[0].atoms[0].charge = 1;
diagrams.no2.stages[0].atoms[2].charge = -1;
diagrams.co.stages[0].atoms[0].charge = -1;
diagrams.co.stages[0].atoms[1].charge = 1;
for (const id of ["h2o", "co2"]) {
  const d = diagrams[id],
    bonded = d.stages[0];
  d.stages.unshift({
    label: "Separate atoms",
    bonds: [],
    atoms: bonded.atoms.map((a) => ({
      ...a,
      lone: Math.max(0, valence[a.symbol] - 4),
      single: Math.min(valence[a.symbol], 8 - valence[a.symbol]),
    })),
  });
}
export function octetCount(stage: Stage, index: number) {
  const a = stage.atoms[index];
  return (
    a.lone * 2 +
    a.single +
    stage.bonds
      .filter((b) => b.a === index || b.b === index)
      .reduce((n, b) => n + b.order * 2, 0)
  );
}
export function validateLewis(d: Diagram) {
  const errors: string[] = [];
  for (const [s, stage] of d.stages.entries()) {
    const total =
      stage.atoms.reduce((n, a) => n + 2 * a.lone + a.single, 0) +
      stage.bonds.reduce((n, b) => n + 2 * b.order, 0);
    if (total !== d.total)
      errors.push(stage.label + " electron total " + total);
    if (s === d.stages.length - 1)
      stage.atoms.forEach((a, i) => {
        const expected = d.ionic && a.charge > 0 ? 0 : a.symbol === "H" ? 2 : 8;
        if (!d.exceptions.includes(i) && octetCount(stage, i) !== expected)
          errors.push(a.symbol + " shell count");
      });
  }
  return errors;
}
