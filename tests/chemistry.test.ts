import { describe, it, expect } from "vitest";
import {
  element,
  classifyBond,
  cations,
  anions,
  formulaFromIons,
  nameIonic,
  nameMolecular,
  pretty,
  parseFormula,
} from "../lib/chemistry";
import { CUTOFFS } from "../data/cutoffs";
describe("Pauling bond model", () => {
  it.each([
    ["H", "H", 0, "nonpolar-covalent"],
    ["Cl", "Cl", 0, "nonpolar-covalent"],
    ["C", "H", 0.35, "nonpolar-covalent"],
    ["C", "O", 0.89, "polar-covalent"],
    ["H", "Cl", 0.96, "polar-covalent"],
    ["O", "H", 1.24, "polar-covalent"],
    ["Mg", "Cl", 1.85, "ionic"],
    ["Mg", "O", 2.13, "ionic"],
    ["Na", "Cl", 2.23, "ionic"],
    ["K", "F", 3.16, "ionic"],
    ["Cu", "Cu", null, "metallic"],
    ["Na", "Ne", null, "not-looking"],
  ] as const)("%s with %s", (a, b, deltaEN, kind) => {
    expect(classifyBond(element(a), element(b))).toMatchObject({
      deltaEN,
      kind,
    });
    expect(classifyBond(element(b), element(a))).toMatchObject({
      deltaEN,
      kind,
    });
  });
  it("assigns partial charges and flags adjustable gray zones", () => {
    expect(classifyBond(element("Cl"), element("H"))).toMatchObject({
      partialNegative: "Cl",
      partialPositive: "H",
    });
    expect(
      classifyBond(element("Mg"), element("Cl"), { ...CUTOFFS, polarMax: 2 }),
    ).toMatchObject({ kind: "polar-covalent", grayZone: true });
  });
  it("includes the exact boundary in the lower zone", () => {
    for (const [delta, expected] of [
      [0.4, "nonpolar-covalent"],
      [1.7, "polar-covalent"],
    ] as const)
      expect(
        classifyBond(
          { ...element("H"), en: 1 },
          { ...element("O"), en: 1 + delta },
        ).kind,
      ).toBe(expected);
  });
});
describe("names and formulas", () => {
  it.each([
    ["Na", 1, "Cl", "NaCl", "sodium chloride"],
    ["Mg", 2, "Cl", "MgCl2", "magnesium chloride"],
    ["Mg", 2, "O", "MgO", "magnesium oxide"],
    ["Al", 3, "O", "Al2O3", "aluminum oxide"],
    ["Fe", 3, "Cl", "FeCl3", "iron(III) chloride"],
    ["Fe", 2, "Cl", "FeCl2", "iron(II) chloride"],
    ["Cu", 2, "O", "CuO", "copper(II) oxide"],
    ["Ca", 2, "CO3", "CaCO3", "calcium carbonate"],
    ["Ca", 2, "NO3", "Ca(NO3)2", "calcium nitrate"],
    ["NH4", 1, "SO4", "(NH4)2SO4", "ammonium sulfate"],
    ["NH4", 1, "Cl", "NH4Cl", "ammonium chloride"],
  ] as const)("%s (%i) with %s", (s, v, t, f, name) => {
    const c = cations.find((i) => i.symbol === s && i.charge === v)!,
      a = anions.find((i) => i.symbol === t)!;
    expect(formulaFromIons(c, a)).toBe(f);
    expect(nameIonic(c, a)).toBe(name);
  });
  it.each([
    ["C", 1, "O", 2, "carbon dioxide"],
    ["C", 1, "O", 1, "carbon monoxide"],
    ["N", 2, "O", 4, "dinitrogen tetroxide"],
    ["P", 1, "Cl", 5, "phosphorus pentachloride"],
    ["S", 1, "F", 6, "sulfur hexafluoride"],
    ["B", 1, "F", 3, "boron trifluoride"],
    ["P", 4, "O", 10, "tetraphosphorus decoxide"],
    ["N", 2, "O", 1, "dinitrogen monoxide"],
  ] as const)("%s%i%s%i", (a, n, b, m, name) =>
    expect(nameMolecular(a, n, b, m)).toBe(name),
  );
  it("typesets grouped ions and charges", () => {
    expect(pretty("SO4^2-")).toBe("SO₄²⁻");
    expect(pretty("Ca(NO3)2")).toBe("Ca(NO₃)₂");
    expect(parseFormula("Fe^3+")).toEqual(["Fe", "^3+"]);
  });
});

import { diagnoseName } from "../lib/chemistry";
import { describe as d2, it as i2, expect as e2 } from "vitest";
d2("name quiz feedback", () => {
  i2("explains missing Roman numerals", () => {
    e2(diagnoseName("iron chloride", "iron(III) chloride")).toMatch(/Roman numeral/);
  });
  i2("explains a wrong numeral", () => {
    e2(diagnoseName("iron(II) chloride", "iron(III) chloride")).toMatch(/charge/);
  });
  i2("rejects prefixes in ionic names", () => {
    e2(diagnoseName("sodium monochloride", "sodium chloride")).toMatch(/prefixes/);
  });
  i2("asks for prefixes in molecular names", () => {
    e2(diagnoseName("nitrogen oxide", "dinitrogen tetroxide")).toMatch(/prefixes/);
  });
  i2("accepts the right answer", () => {
    e2(diagnoseName("carbon dioxide", "carbon dioxide")).toBeNull();
  });
});
