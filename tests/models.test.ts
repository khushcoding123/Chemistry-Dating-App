import { describe, it, expect } from "vitest";
import { molecules, rockSalt, fcc, ionRatio, neighbors, center, angle, LATTICE, SHELLS } from "../data/models";
import { outcome } from "../lib/pairs";
import { elements } from "../data/elements";

describe("3D model geometry", () => {
  it("water is bent at about 104.5° with 0.958 Å bonds", () => {
    const w = molecules.h2o;
    expect(angle(w, 1, 0, 2)).toBeCloseTo(104.5, 0);
    const [o, h] = [w.atoms[0].p, w.atoms[1].p];
    expect(Math.hypot(o[0] - h[0], o[1] - h[1], o[2] - h[2])).toBeCloseTo(0.958, 2);
    expect(w.lonePairs?.[0]).toBe(2);
  });
  it("carbon dioxide is linear with two double bonds", () => {
    expect(angle(molecules.co2, 1, 0, 2)).toBeCloseTo(180, 3);
    expect(molecules.co2.bonds.every((b) => b[2] === 2)).toBe(true);
  });
  it("methane is tetrahedral", () => {
    expect(angle(molecules.ch4, 1, 0, 2)).toBeCloseTo(109.47, 1);
  });
  it("N2 is triple, O2 double, H2 single", () => {
    expect(molecules.n2.bonds[0][2]).toBe(3);
    expect(molecules.o2.bonds[0][2]).toBe(2);
    expect(molecules.h2.bonds[0][2]).toBe(1);
  });
  it("every bulk ion in rock salt has six opposite-charge nearest neighbours", () => {
    const m = rockSalt("Na", "Cl", LATTICE.NaCl);
    const c = center(m);
    const n = neighbors(m, c, LATTICE.NaCl / 2);
    expect(n).toHaveLength(6);
    expect(n.every((i) => m.atoms[i].el !== m.atoms[c].el)).toBe(true);
    const counts = m.atoms.reduce((a, x) => ((a[x.el] = (a[x.el] ?? 0) + 1), a), {} as Record<string, number>);
    expect(Math.abs(counts.Na - counts.Cl)).toBeLessThanOrEqual(1);
  });
  it("copper is fcc with twelve nearest neighbours", () => {
    const m = fcc("Cu", LATTICE.Cu);
    expect(neighbors(m, center(m), LATTICE.Cu / Math.SQRT2)).toHaveLength(12);
    expect(m.sea).toBe(true);
  });
  it("ion ratios balance charge", () => {
    expect(ionRatio("Mg", 2, "Cl", -1).formula).toBe("MgCl2");
    expect(ionRatio("Al", 3, "O", -2).formula).toBe("Al2O3");
    const m = ionRatio("Mg", 2, "Cl", -1);
    expect(m.atoms.reduce((s, a) => s + (a.charge ?? 0), 0)).toBe(0);
  });
  it("shell counts match atomic numbers", () => {
    for (const e of elements) expect(SHELLS[e.symbol]?.reduce((a, b) => a + b, 0)).toBe(e.z);
  });
});

describe("pair outcomes", () => {
  it("Na + Cl is the NaCl lattice", () => {
    const o = outcome("Cl", "Na", "ionic");
    expect(o.formula).toBe("NaCl");
    expect(o.model?.kind).toBe("lattice");
  });
  it("Mg + Cl gives MgCl₂ as a ratio, not a molecule", () => {
    const o = outcome("Mg", "Cl", "ionic");
    expect(o.formula).toBe("MgCl₂");
    expect(o.model?.kind).toBe("ratio");
    expect(o.model?.atoms.filter((a) => a.el === "Cl")).toHaveLength(2);
  });
  it("Fe + Cl reports two possible compounds", () => {
    const o = outcome("Fe", "Cl", "polar-covalent");
    expect(o.status).toBe("several");
    expect(o.others).toContain("FeCl₂");
    expect(o.others).toContain("FeCl₃");
  });
  it("H + O is water; N + O has several", () => {
    expect(outcome("O", "H", "polar-covalent").model?.id).toBe("h2o");
    expect(outcome("N", "O", "polar-covalent").status).toBe("several");
  });
  it("noble gases form nothing", () => {
    expect(outcome("Ne", "Na", "not-looking").status).toBe("none");
  });
});

import { appBond, element } from "../lib/chemistry";
describe("metal + nonmetal pairs", () => {
  it("Na–S, Na–P and Na–H are shown as ionic", () => {
    for (const x of ["S", "P", "H"]) expect(appBond(element("Na"), element(x)).kind).toBe("ionic");
  });
  it("Na + S gives Na₂S and Na + H gives NaH", () => {
    expect(outcome("Na", "S", "ionic").formula).toBe("Na₂S");
    expect(outcome("H", "Na", "ionic").formula).toBe("NaH");
  });
  it("nonmetal pairs are unchanged", () => {
    expect(appBond(element("H"), element("O")).kind).toBe("polar-covalent");
  });
});
