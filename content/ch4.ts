export default [
  {
    id: "e1",
    title: "What the attraction score measures",
    body: "Electronegativity describes how strongly a bonded atom draws shared electron density toward itself. On the relative Pauling scale fluorine scores 3.98, higher than oxygen at 3.44. Neon and argon have no usual score in this table.",
    claims: [
      {
        claim: "Many noble gases have no tabulated value",
        because:
          "they rarely form the bonds used to estimate electronegativity.",
      },
    ],
    note: "Attraction Score is a property of atoms in bonds. It does not rank people or describe how an isolated atom looks.",
  },
  {
    id: "e2",
    title: "Read the periodic trend",
    body: "Compare lithium and fluorine across period two. Their valence electrons occupy the same main shell, but fluorine has more protons and a smaller radius. Now compare fluorine with iodine below it. Iodine’s bonding electrons occupy a shell farther from its nucleus.",
    claims: [
      {
        claim: "Generally increases across a period",
        because:
          "effective nuclear attraction grows as protons are added within the same shell.",
      },
      {
        claim: "Generally decreases down a group",
        because:
          "additional inner shells shield outer electrons and increase their distance from the nucleus.",
      },
    ],
    note: "The strongest pull is near the upper right, at fluorine. The lower-left metals generally pull less strongly.",
  },
  {
    id: "e3",
    title: "Predict the direction of a dipole",
    body: "Subtract the smaller Pauling value from the larger. A small difference suggests roughly even sharing. A moderate difference suggests a polar bond. Its electron-rich end carries δ− and its electron-poor end δ+. The dipole arrow points from the crossed positive tail toward the negative end.",
    claims: [
      {
        claim: "A large difference suggests ionic character",
        because: "one atom draws the bonding electrons much more strongly.",
      },
    ],
    note: "The calculator uses the spec’s example boundaries of 0.40 and 1.70. Bond character varies continuously. Metal–nonmetal compounds often behave as ionic solids even in the gray zone.",
  },
];
