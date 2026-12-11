export default [
  {
    id: "n1",
    title: "Name the ions, then balance them",
    body: "Start with the cation’s name. Add a Roman numeral when the metal can have different charges. Use an -ide ending for a single-atom anion. Keep a polyatomic ion’s established name. To reverse the process, choose the smallest whole numbers of ions that cancel the total charge.",
    claims: [
      {
        claim: "Ionic names omit counting prefixes",
        because: "the ion charges determine the simplest neutral ratio.",
      },
    ],
    note: "A Roman numeral tells you the charge on one metal ion. Parentheses around a repeated polyatomic ion keep its atoms together.",
  },
  {
    id: "n2",
    title: "Count the atoms in a molecular name",
    body: "For a binary molecular compound, read the first element and then the second. Prefixes record the actual atom counts. Omit mono- on the first name, keep the prefix on the second, and end the second name with -ide. Never reduce the molecular subscripts.",
    claims: [
      {
        claim: "N₂O₄ keeps its two and four",
        because:
          "a molecular formula counts atoms in one molecule. Reducing it would describe a different molecule.",
      },
    ],
    note: "In familiar oxide names a final a or o can drop from a prefix, as in monoxide and tetroxide. The i stays in dioxide.",
  },
];
