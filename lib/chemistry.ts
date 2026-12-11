import { elements } from "../data/elements";
import { CUTOFFS } from "../data/cutoffs";
export type Element = (typeof elements)[number];
export function element(symbol: string) {
  const found = elements.find((e) => e.symbol === symbol);
  if (!found) throw new Error("Unknown element: " + symbol);
  return found;
}
export const kinds = {
  "not-looking": "Not looking",
  metallic: "Metallic",
  ionic: "Ionic",
  "polar-covalent": "Polar covalent",
  "nonpolar-covalent": "Nonpolar covalent",
};
type Result = {
  kind: keyof typeof kinds;
  deltaEN: number | null;
  grayZone?: boolean;
  partialPositive?: string;
  partialNegative?: string;
};
export function classifyBond(
  a: Element,
  b: Element,
  cutoffs = CUTOFFS,
): Result {
  if (a.en === null || b.en === null)
    return { kind: "not-looking", deltaEN: null };
  if (a.category === "metal" && b.category === "metal")
    return { kind: "metallic", deltaEN: null };
  const deltaEN = Number(Math.abs(a.en - b.en).toFixed(2));
  const kind =
    deltaEN <= cutoffs.nonpolarMax
      ? "nonpolar-covalent"
      : deltaEN <= cutoffs.polarMax
        ? "polar-covalent"
        : "ionic";
  const categories = [a.category, b.category];
  const grayZone =
    categories.includes("metal") &&
    categories.includes("nonmetal") &&
    kind !== "ionic";
  return {
    kind,
    deltaEN,
    grayZone,
    ...(kind === "polar-covalent"
      ? {
          partialPositive: (a.en < b.en ? a : b).symbol,
          partialNegative: (a.en > b.en ? a : b).symbol,
        }
      : {}),
  };
}
export interface Ion {
  symbol: string;
  name: string;
  charge: number;
  poly?: boolean;
  variable?: boolean;
}
export const cations: Ion[] = [
  { symbol: "Na", name: "sodium", charge: 1 },
  { symbol: "K", name: "potassium", charge: 1 },
  { symbol: "Mg", name: "magnesium", charge: 2 },
  { symbol: "Ca", name: "calcium", charge: 2 },
  { symbol: "Al", name: "aluminum", charge: 3 },
  { symbol: "Zn", name: "zinc", charge: 2 },
  ...[2, 3].map((charge) => ({
    symbol: "Fe",
    name: "iron",
    variable: true,
    charge,
  })),
  ...[1, 2].map((charge) => ({
    symbol: "Cu",
    name: "copper",
    variable: true,
    charge,
  })),
  { symbol: "NH4", name: "ammonium", charge: 1, poly: true },
];
export const roots: Record<string, string> = {
  Cl: "chlor",
  F: "fluor",
  Br: "brom",
  I: "iod",
  O: "ox",
  S: "sulf",
  N: "nitr",
  P: "phosph",
  H: "hydr",
  C: "carb",
};
export const anions: Ion[] = [
  ...Object.entries({
    Cl: -1,
    F: -1,
    Br: -1,
    I: -1,
    O: -2,
    S: -2,
    N: -3,
    P: -3,
  }).map(([symbol, charge]) => ({
    symbol,
    charge,
    name: roots[symbol] + "ide",
  })),
  ...(
    [
      ["OH", "hydroxide", -1],
      ["NO3", "nitrate", -1],
      ["NO2", "nitrite", -1],
      ["HCO3", "hydrogen carbonate", -1],
      ["C2H3O2", "acetate", -1],
      ["ClO3", "chlorate", -1],
      ["CO3", "carbonate", -2],
      ["SO4", "sulfate", -2],
      ["SO3", "sulfite", -2],
      ["PO4", "phosphate", -3],
    ] as const
  ).map(([symbol, name, charge]) => ({ symbol, name, charge, poly: true })),
];
export const prefixes = [
  "",
  "mono",
  "di",
  "tri",
  "tetra",
  "penta",
  "hexa",
  "hepta",
  "octa",
  "nona",
  "deca",
];
export function toRoman(n: number) {
  return ["", "I", "II", "III", "IV", "V", "VI", "VII"][n];
}
export function gcd(a: number, b: number): number {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}
export function formulaFromIons(c: Ion, a: Ion) {
  const g = gcd(c.charge, -a.charge);
  function part(i: Ion, n: number) {
    return n === 1 ? i.symbol : (i.poly ? "(" + i.symbol + ")" : i.symbol) + n;
  }
  return part(c, -a.charge / g) + part(a, c.charge / g);
}
export function nameIonic(c: Ion, a: Ion) {
  return (
    c.name + (c.variable ? "(" + toRoman(c.charge) + ")" : "") + " " + a.name
  );
}
export function nameMolecular(a: string, n: number, b: string, m: number) {
  const second = roots[b] + "ide";
  const prefix = second.startsWith("o")
    ? prefixes[m].replace(/[ao]$/, "")
    : prefixes[m];
  return (
    (n === 1 ? "" : prefixes[n]) +
    element(a).name.toLowerCase() +
    " " +
    prefix +
    second
  );
}
export function ionString(i: Ion) {
  return (
    i.symbol +
    "^" +
    (Math.abs(i.charge) > 1 ? Math.abs(i.charge) : "") +
    (i.charge > 0 ? "+" : "-")
  );
}
export function parseFormula(s: string) {
  return s.match(/\^[\d]*[+−-]|\d+|[^\d^]+/g) ?? [];
}
export function pretty(s: string) {
  return parseFormula(s)
    .map((t) =>
      t.startsWith("^")
        ? [...t.slice(1)]
            .map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)] ?? (c === "+" ? "⁺" : "⁻"))
            .join("")
        : /^\d/.test(t)
          ? [...t].map((c) => "₀₁₂₃₄₅₆₇₈₉"[Number(c)]).join("")
          : t,
    )
    .join("");
}
