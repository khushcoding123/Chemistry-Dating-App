import { elements, type ElementProfile } from "../data/elements";
import { appBond, cations, anions, element, nameIonic } from "./chemistry";
import { outcome, type PairOutcome } from "./pairs";

/**
 * The game's "chemistry score" for two elements (0–100).
 * It is a game rule built from real properties, not a measured quantity:
 *  - noble gases are "not looking" (0)
 *  - metal + nonmetal: ionic. Score rises with the electronegativity gap (ΔEN)
 *    and with how neatly the electrons given match the electrons needed.
 *  - nonmetal + nonmetal: covalent. A real, well-known molecule scores high.
 *  - metal + metal: metallic bonding. Friends in a shared electron sea.
 * A pair with no single well-known compound is capped at "It's complicated".
 */

export type Tier = { label: string; short: string; tone: string };
export const TIERS: (Tier & { min: number })[] = [
  { min: 90, label: "Perfect match", short: "Perfect", tone: "perfect" },
  { min: 75, label: "Great match", short: "Great", tone: "great" },
  { min: 50, label: "It’s complicated", short: "Complicated", tone: "meh" },
  { min: 1, label: "Just friends", short: "Friends", tone: "friends" },
  { min: 0, label: "Not looking", short: "Not looking", tone: "none" },
];
export const MATCH_AT = 75;
export const tierOf = (score: number) => TIERS.find((t) => score >= t.min)!;

export const bondLabel: Record<string, string> = {
  "not-looking": "No bond",
  metallic: "Metallic bond",
  ionic: "Ionic bond",
  "polar-covalent": "Polar covalent bond",
  "nonpolar-covalent": "Nonpolar covalent bond",
};

export type Compat = {
  a: string;
  b: string;
  score: number;
  tier: Tier;
  kind: string;
  bond: string;
  deltaEN: number | null;
  /** Compound name when the pair has one definite compound. */
  name?: string;
  reasons: string[];
  date: PairOutcome;
};

const ALLOYS: Record<string, string> = {
  "Cu+Zn": "brass",
  "Ag+Cu": "sterling silver",
  "Al+Cu": "aluminum bronze",
};

const key = (a: string, b: string) => [a, b].sort().join("+");
const e = (n: number) => `${n} e⁻`;

/** Electrons a nonmetal needs to fill its outer shell. */
function needs(x: ElementProfile) {
  if (x.symbol === "H") return 1;
  return 8 - x.valence;
}
/** Charges a metal commonly forms. */
function charges(sym: string) {
  return cations.filter((c) => !c.poly && c.symbol === sym).map((c) => c.charge);
}

const cache = new Map<string, Compat>();

export function compat(a: string, b: string): Compat {
  const k = a + ">" + b;
  const hit = cache.get(k);
  if (hit) return hit;
  const A = element(a) as ElementProfile,
    B = element(b) as ElementProfile;
  const raw = appBond(A, B);
  // Two nonmetals (or a metalloid) never trade whole electrons in this model: BF₃ and SiF₄ are shared-pair molecules.
  const noMetal = A.category !== "metal" && B.category !== "metal";
  const r = noMetal && raw.kind === "ionic" ? { ...raw, kind: "polar-covalent" as const } : raw;
  const date = outcome(a, b, r.kind);
  let score = 0;
  let reasons: string[] = [];

  const metal = [A, B].find((x) => x.category === "metal");
  const other = metal === A ? B : A;

  if (r.kind === "not-looking") {
    const n = [A, B].filter((x) => x.category === "noble-gas");
    score = 0;
    reasons = [
      `${n.map((x) => x.name).join(" and ")} ${n.length > 1 ? "already have" : "already has"} a full shell`,
      "Full shell = stable = not looking",
    ];
  } else if (r.kind === "metallic") {
    const alloy = ALLOYS[key(a, b)];
    score = alloy ? 62 : 42;
    reasons = [
      "Both are metals: both want to give electrons",
      "They pool electrons in a shared “sea”",
      alloy ? `Together they make ${alloy} (an alloy)` : "A group house, not a couple",
    ];
  } else if (metal && other.category === "metalloid") {
    score = 30;
    reasons = [
      `${metal.name} gives electrons; ${other.name} is in between`,
      "No simple, classic compound",
    ];
  } else if (metal && other.symbol === "H") {
    score = 60;
    reasons = [
      `${metal.name} can give hydrogen an electron (H⁻)`,
      "Hydrides exist, but hydrogen usually prefers sharing",
    ];
  } else if (metal) {
    const q = charges(metal.symbol),
      t = needs(other),
      fit = Math.max(...q.map((c) => (c === t ? 1 : c % t === 0 || t % c === 0 ? 0.85 : 0.75)));
    const d = r.deltaEN ?? 0;
    // Nitrides and phosphides (3 electrons needed) are real but less common partners.
    score = Math.round(Math.min(99, 60 + 20 * fit + 6 * d - (t >= 3 ? 5 : 0)));
    reasons = [
      `${metal.name} gives ${q.map(e).join(" or ")}`,
      `${other.name} needs ${e(t)}`,
      `Pull gap (ΔEN) ${d.toFixed(2)}: ${d > 1.7 ? "big" : "medium"}, so electrons move over`,
    ];
  } else {
    // two nonmetals / metalloids: covalent
    const na = needs(A),
      nb = needs(B),
      iconic = ["H+O", "C+O", "C+H", "H+N"].includes(key(a, b));
    score = date.status === "example" ? (iconic ? 95 : 86) : date.status === "several" && date.others && !date.others.startsWith("For a pair") ? 70 : 56;
    const d = r.deltaEN ?? 0;
    reasons = [
      `${A.name} needs ${e(na)}, ${B.name} needs ${e(nb)}`,
      "Neither gives up electrons, so they share pairs",
      r.kind === "polar-covalent"
        ? `Pull gap (ΔEN) ${d.toFixed(2)}: ${(A.en! > B.en! ? A : B).name} pulls harder`
        : `Pull gap (ΔEN) ${d.toFixed(2)}: an even share`,
    ];
  }
  // Cap pairs with no definite compound. Variable-charge metals (FeCl₂ and FeCl₃) are real, so they keep their score.
  const vague = date.status === "several" && (!date.others || /^For a/.test(date.others));
  if (vague && score > 72) score = 72;
  if (date.status === "none") score = 0;

  let name = date.name;
  if (!name && date.status === "example" && metal) {
    if (other.symbol === "H") name = metal.name.toLowerCase() + " hydride";
    else {
      const an = anions.find((x) => !x.poly && x.symbol === other.symbol),
        ca = cations.find((x) => !x.poly && x.symbol === metal.symbol);
      if (an && ca) name = nameIonic(ca, an);
    }
  }
  const res: Compat = {
    name,
    a,
    b,
    score,
    tier: tierOf(score),
    kind: r.kind,
    bond: bondLabel[r.kind],
    deltaEN: r.deltaEN,
    reasons,
    date,
  };
  cache.set(k, res);
  return res;
}

/** Every other element, best date first. */
export function rankFor(sym: string) {
  return elements
    .filter((x) => x.symbol !== sym)
    .map((x) => compat(sym, x.symbol))
    .sort((p, q) => q.score - p.score || p.b.localeCompare(q.b));
}
