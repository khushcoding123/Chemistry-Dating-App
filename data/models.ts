/**
 * 3D model data. Distances in ångströms.
 * Molecular geometries use standard experimental gas-phase values
 * (NIST CCCBDB / common textbook values); lattices use room-temperature
 * lattice constants. Shapes are verified by tests/models.test.ts.
 */
export type V3 = [number, number, number];
export type ModelAtom = { el: string; p: V3; charge?: number };
export type Model = {
  id: string;
  name: string;
  formula: string;
  kind: "molecule" | "lattice" | "ratio";
  atoms: ModelAtom[];
  bonds: [number, number, number][];
  /** Lone pairs drawn on an atom, by atom index. */
  lonePairs?: Record<number, number>;
  /** Delocalized electrons drawn as a conceptual sea (metallic only). */
  sea?: boolean;
  /** Plain-language caveat shown under the viewer. */
  note: string;
  geometry?: string;
};

const r1 = (n: number) => Math.round(n * 1000) / 1000;
/** Place two outer atoms symmetric about the y axis with bond length d and angle theta (degrees). */
function bent(d: number, theta: number): [V3, V3] {
  const h = (theta / 2) * (Math.PI / 180);
  return [
    [r1(-d * Math.sin(h)), r1(-d * Math.cos(h)), 0],
    [r1(d * Math.sin(h)), r1(-d * Math.cos(h)), 0],
  ];
}
const diatomic = (
  id: string,
  name: string,
  a: string,
  b: string,
  d: number,
  order: number,
  lp: [number, number],
  note: string,
): Model => ({
  id,
  name,
  formula: a === b ? a + "₂" : a + b,
  kind: "molecule",
  atoms: [
    { el: a, p: [-d / 2, 0, 0] },
    { el: b, p: [d / 2, 0, 0] },
  ],
  bonds: [[0, 1, order]],
  lonePairs: { 0: lp[0], 1: lp[1] },
  note,
  geometry: "linear",
});

const [h1, h2] = bent(0.958, 104.5);
const [nh1, nh2] = bent(1.012, 106.7);
const t = r1(1.087 / Math.sqrt(3));

export const molecules: Record<string, Model> = {
  h2o: {
    id: "h2o",
    name: "water",
    formula: "H₂O",
    kind: "molecule",
    atoms: [
      { el: "O", p: [0, 0.2, 0] },
      { el: "H", p: [h1[0], h1[1] + 0.2, 0] },
      { el: "H", p: [h2[0], h2[1] + 0.2, 0] },
    ],
    bonds: [
      [0, 1, 1],
      [0, 2, 1],
    ],
    lonePairs: { 0: 2 },
    note: "Bent, H–O–H about 104.5°. Two shared pairs and two lone pairs on oxygen. Lone-pair positions are schematic.",
    geometry: "bent",
  },
  co2: {
    id: "co2",
    name: "carbon dioxide",
    formula: "CO₂",
    kind: "molecule",
    atoms: [
      { el: "C", p: [0, 0, 0] },
      { el: "O", p: [-1.16, 0, 0] },
      { el: "O", p: [1.16, 0, 0] },
    ],
    bonds: [
      [0, 1, 2],
      [0, 2, 2],
    ],
    lonePairs: { 1: 2, 2: 2 },
    note: "Linear, O=C=O at 180°. Two double bonds; each oxygen keeps two lone pairs. Lone-pair positions are schematic.",
    geometry: "linear",
  },
  h2: diatomic("h2", "hydrogen", "H", "H", 0.741, 1, [0, 0], "One shared pair. Each hydrogen counts two electrons, a full duet."),
  o2: diatomic("o2", "oxygen", "O", "O", 1.208, 2, [2, 2], "Drawn with the Lewis double bond taught in class. (Real O₂ has two unpaired electrons, which a simple Lewis structure doesn’t show.)"),
  n2: diatomic("n2", "nitrogen", "N", "N", 1.098, 3, [1, 1], "A triple bond: three shared pairs, plus one lone pair on each nitrogen."),
  hcl: diatomic("hcl", "hydrogen chloride", "H", "Cl", 1.275, 1, [0, 3], "One shared pair, pulled toward chlorine: H is δ+ and Cl is δ−."),
  hf: diatomic("hf", "hydrogen fluoride", "H", "F", 0.917, 1, [0, 3], "One shared pair, strongly pulled toward fluorine."),
  ch4: {
    id: "ch4",
    name: "methane",
    formula: "CH₄",
    kind: "molecule",
    atoms: [
      { el: "C", p: [0, 0, 0] },
      { el: "H", p: [t, t, t] },
      { el: "H", p: [-t, -t, t] },
      { el: "H", p: [-t, t, -t] },
      { el: "H", p: [t, -t, -t] },
    ],
    bonds: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
      [0, 4, 1],
    ],
    note: "Tetrahedral, H–C–H about 109.5°. Four shared pairs give carbon its octet.",
    geometry: "tetrahedral",
  },
  nh3: {
    id: "nh3",
    name: "ammonia",
    formula: "NH₃",
    kind: "molecule",
    atoms: [
      { el: "N", p: [0, 0.35, 0] },
      { el: "H", p: [nh1[0], nh1[1] + 0.35, -0.38] },
      { el: "H", p: [nh2[0], nh2[1] + 0.35, -0.38] },
      { el: "H", p: [0, -0.02, 0.94] },
    ],
    bonds: [
      [0, 1, 1],
      [0, 2, 1],
      [0, 3, 1],
    ],
    lonePairs: { 0: 1 },
    note: "Trigonal pyramidal, about 107°. Three shared pairs and one lone pair on nitrogen. Coordinates are approximate.",
    geometry: "trigonal pyramidal",
  },
};

/** Rock-salt (NaCl-type) block of n×n×n ions, spacing a/2. */
export function rockSalt(cation: string, anion: string, aConst: number, n = 5): Model {
  const s = aConst / 2,
    o = ((n - 1) * s) / 2,
    atoms: ModelAtom[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      for (let k = 0; k < n; k++) {
        const cat = (i + j + k) % 2 === 0;
        atoms.push({
          el: cat ? cation : anion,
          p: [r1(i * s - o), r1(j * s - o), r1(k * s - o)],
          charge: cat ? 1 : -1,
        });
      }
  return {
    id: "rocksalt-" + cation + anion,
    name: "",
    formula: cation + anion,
    kind: "lattice",
    atoms,
    bonds: [],
    note: "A small piece of an extended lattice: the crystal continues in every direction. There are no separate molecules. Each ion inside touches six ions of the opposite charge.",
  };
}

/** Face-centered cubic metal, cubes × cubes × cubes unit cells. */
export function fcc(el: string, aConst: number, cubes = 3): Model {
  const pts = new Map<string, V3>(),
    half = (cubes * aConst) / 2;
  const basis: V3[] = [
    [0, 0, 0],
    [0.5, 0.5, 0],
    [0.5, 0, 0.5],
    [0, 0.5, 0.5],
  ];
  for (let i = 0; i <= cubes; i++)
    for (let j = 0; j <= cubes; j++)
      for (let k = 0; k <= cubes; k++)
        for (const b of basis) {
          const p = [i + b[0], j + b[1], k + b[2]];
          if (p.some((v) => v > cubes)) continue;
          const q = p.map((v) => r1(v * aConst - half)) as V3;
          pts.set(q.join(","), q);
        }
  return {
    id: "fcc-" + el,
    name: "",
    formula: el,
    kind: "lattice",
    atoms: [...pts.values()].map((p) => ({ el, p, charge: 1 })),
    bonds: [],
    sea: true,
    note: "Metal cations in a face-centered cubic lattice, surrounded by delocalized valence electrons. The drifting dots are a conceptual picture of the electron sea, not real electron paths.",
  };
}

/** Formula-unit ratio for ionic compounds whose crystal we don't model. Not a molecule. */
export function ionRatio(cation: string, cq: number, anion: string, aq: number): Model {
  const g = (a: number, b: number): number => (b ? g(b, a % b) : a),
    d = g(cq, -aq),
    nc = -aq / d,
    na = cq / d,
    atoms: ModelAtom[] = [];
  const row = (el: string, n: number, y: number, q: number) => {
    for (let i = 0; i < n; i++) atoms.push({ el, p: [r1((i - (n - 1) / 2) * 3.2), y, 0], charge: q });
  };
  row(cation, nc, 1.6, cq);
  row(anion, na, -1.6, aq);
  return {
    id: "ratio-" + cation + anion,
    name: "",
    formula: cation + (nc > 1 ? nc : "") + anion + (na > 1 ? na : ""),
    kind: "ratio",
    atoms,
    bonds: [],
    note: "The ions in one formula unit, shown only to make the ratio visible. In the real solid these ions belong to an extended crystal lattice, not a separate molecule.",
  };
}

/** Lattice constants (Å, room temperature). */
export const LATTICE = { NaCl: 5.64, KCl: 6.29, NaF: 4.63, MgO: 4.21, CaO: 4.81, Cu: 3.615 } as const;

export function neighbors(m: Model, index: number, d: number, tol = 0.05) {
  const a = m.atoms[index].p;
  return m.atoms
    .map((b, i) => [i, Math.hypot(b.p[0] - a[0], b.p[1] - a[1], b.p[2] - a[2])] as const)
    .filter(([i, r]) => i !== index && Math.abs(r - d) < tol)
    .map(([i]) => i);
}
export function center(m: Model) {
  let best = 0,
    bd = Infinity;
  m.atoms.forEach((a, i) => {
    const r = Math.hypot(...a.p);
    if (r < bd) {
      bd = r;
      best = i;
    }
  });
  return best;
}
export function angle(m: Model, a: number, c: number, b: number) {
  const p = m.atoms[a].p,
    q = m.atoms[c].p,
    r = m.atoms[b].p;
  const u = p.map((v, i) => v - q[i]),
    w = r.map((v, i) => v - q[i]);
  const dot = u[0] * w[0] + u[1] * w[1] + u[2] * w[2];
  return (Math.acos(dot / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI;
}

/** Shell occupancy for the simplified shell model (counts per shell). */
export const SHELLS: Record<string, number[]> = {
  H: [1], B: [2, 3], C: [2, 4], N: [2, 5], O: [2, 6], F: [2, 7], Ne: [2, 8],
  Na: [2, 8, 1], Mg: [2, 8, 2], Al: [2, 8, 3], P: [2, 8, 5], S: [2, 8, 6],
  Cl: [2, 8, 7], Ar: [2, 8, 8], K: [2, 8, 8, 1], Ca: [2, 8, 8, 2],
  Fe: [2, 8, 14, 2], Cu: [2, 8, 18, 1], Zn: [2, 8, 18, 2],
};
