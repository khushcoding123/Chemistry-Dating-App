import { it, expect } from "vitest";
import { compat, rankFor, MATCH_AT } from "../lib/match";
import { elements } from "../data/elements";

it("scores classic couples as perfect and noble gases as not looking", () => {
  for (const [a, b] of [["Na", "Cl"], ["Mg", "O"], ["K", "F"], ["H", "O"], ["C", "O"]])
    expect(compat(a, b).score).toBeGreaterThanOrEqual(90);
  for (const n of ["He", "Ne", "Ar"]) for (const x of ["Na", "Cl", "H"]) expect(compat(n, x).score).toBe(0);
  expect(compat("Cu", "Fe").score).toBeLessThan(MATCH_AT);
});

it("is symmetric and gives every element at least one match except noble gases", () => {
  for (const a of elements)
    for (const b of elements)
      if (a !== b) expect(compat(a.symbol, b.symbol).score).toBe(compat(b.symbol, a.symbol).score);
  for (const e of elements) {
    const best = rankFor(e.symbol)[0];
    if (e.category === "noble-gas") expect(best.score).toBe(0);
    else expect(best.score, e.symbol).toBeGreaterThanOrEqual(MATCH_AT);
  }
});

it("keeps reasons short enough to scan", () => {
  for (const a of elements)
    for (const b of elements)
      if (a !== b) {
        const c = compat(a.symbol, b.symbol);
        expect(c.reasons.length).toBeLessThanOrEqual(3);
        for (const r of c.reasons) expect(r.length, r).toBeLessThanOrEqual(70);
      }
  for (const e of elements) {
    expect(e.bio.length, e.symbol).toBeLessThanOrEqual(64);
    expect(e.shells.reduce((s, n) => s + n, 0)).toBe(e.z);
  }
});
