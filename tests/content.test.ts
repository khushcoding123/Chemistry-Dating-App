import { it, expect } from "vitest";
import { lessons, rubricId } from "../content";
import { diagrams, validateLewis, octetCount } from "../data/lewis";
import { elements } from "../data/elements";
it.each(Object.entries(diagrams))(
  "%s conserves all valence electrons and fills the expected shells",
  (_, d) => expect(validateLewis(d)).toEqual([]),
);
it("shows the specific exceptions and the ammonium donor pair", () => {
  for (const [id, n] of Object.entries({ bf3: 6, pcl5: 10, sf6: 12, no2: 7 }))
    expect(octetCount(diagrams[id].stages.at(-1)!, 0)).toBe(n);
  expect(
    diagrams.nh4.stages.at(-1)!.bonds.filter((b) => b.donated),
  ).toHaveLength(1);
});
it("covers all twenty rubric criteria with explanations and unique anchors", () => {
  const all = lessons.flat();
  expect(new Set(all.map((l) => l.id)).size).toBe(all.length);
  expect(new Set(all.map((l) => rubricId(l.id)))).toEqual(
    new Set(
      "O1 O2 O3 I1 I2 I3 I4 C1 C2 C3 C4 C5 C6 M1 M2 E1 E2 E3 N1 N2".split(" "),
    ),
  );
  for (const l of all) {
    expect(l.body).not.toMatch(/TODO|✍️/);
    expect(l.claims.length).toBeGreaterThan(0);
    for (const c of l.claims)
      expect(c.because.trim().length).toBeGreaterThan(0);
  }
});
it("has complete selectable element profiles", () => {
  expect(elements).toHaveLength(19);
  expect(new Set(elements.map((e) => e.symbol)).size).toBe(19);
});
