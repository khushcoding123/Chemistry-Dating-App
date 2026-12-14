/**
 * Element profiles. Numbers (Z, group, period, configuration, χ, IE₁, van der Waals
 * radius, melting point, phase, oxidation states) come from the project's
 * "Periodic Table Reference for Advanced Chemistry". Personalities are written from
 * those properties: each line should point at something real about the element.
 *
 * `valence` is the outer-shell electron count. `category` drives the bond model:
 * metal, nonmetal, metalloid or noble-gas (no electronegativity, "not looking").
 */
export type Family =
  | "alkali"
  | "alkaline"
  | "transition"
  | "post-transition"
  | "metalloid"
  | "nonmetal"
  | "halogen"
  | "noble";

export type ElementProfile = {
  symbol: string;
  name: string;
  z: number;
  group: number;
  period: number;
  category: "metal" | "nonmetal" | "metalloid" | "noble-gas";
  family: Family;
  valence: number;
  shells: number[];
  en: number | null;
  config: string;
  ox: string;
  phase: "Gas" | "Liquid" | "Solid";
  meltK: number | null;
  radius: number;
  ie: number;
  /** Dating-app persona */
  vibe: string;
  bio: string;
  tags: [string, string, string];
  wants: string;
  ick: string;
  fact: string;
};

export const familyName: Record<Family, string> = {
  alkali: "Alkali metal",
  alkaline: "Alkaline earth metal",
  transition: "Transition metal",
  "post-transition": "Metal",
  metalloid: "Metalloid",
  nonmetal: "Nonmetal",
  halogen: "Halogen",
  noble: "Noble gas",
};

export const elements: ElementProfile[] = [
  {
    symbol: "H", name: "Hydrogen", z: 1, group: 1, period: 1, category: "nonmetal", family: "nonmetal",
    valence: 1, shells: [1], en: 2.2, config: "1s¹", ox: "−1, +1", phase: "Gas", meltK: 13.81, radius: 120, ie: 13.6,
    vibe: "The Starter",
    bio: "Smallest one here. I get along with almost everyone.",
    tags: ["Lightest element", "Shares or gives", "In water & stars"],
    wants: "Just 1 more electron",
    ick: "Being asked for 8",
    fact: "Can be +1 (in H₂O) or −1 (in NaH).",
  },
  {
    symbol: "He", name: "Helium", z: 2, group: 18, period: 1, category: "noble-gas", family: "noble",
    valence: 2, shells: [2], en: null, config: "1s²", ox: "0", phase: "Gas", meltK: null, radius: 140, ie: 24.59,
    vibe: "The Loner",
    bio: "Full shell, zero interest. Happily single.",
    tags: ["Noble gas", "Party balloons", "Never bonds"],
    wants: "Nothing. I'm complete.",
    ick: "Commitment of any kind",
    fact: "Hardest atom to ionize: IE₁ 24.6 eV.",
  },
  {
    symbol: "Li", name: "Lithium", z: 3, group: 1, period: 2, category: "metal", family: "alkali",
    valence: 1, shells: [2, 1], en: 0.98, config: "[He] 2s¹", ox: "+1", phase: "Solid", meltK: 453.65, radius: 182, ie: 5.39,
    vibe: "The Lightweight",
    bio: "Lightest metal. I travel light and give fast.",
    tags: ["Alkali metal", "Phone batteries", "Floats on oil"],
    wants: "Someone to take 1 electron",
    ick: "Clingy electrons",
    fact: "Least dense metal: 0.534 g/cm³.",
  },
  {
    symbol: "B", name: "Boron", z: 5, group: 13, period: 2, category: "metalloid", family: "metalloid",
    valence: 3, shells: [2, 3], en: 2.04, config: "[He] 2s² 2p¹", ox: "+3", phase: "Solid", meltK: 2348, radius: 192, ie: 8.3,
    vibe: "The Minimalist",
    bio: "Chill. Six electrons is plenty for me.",
    tags: ["Metalloid", "Super hard", "Octet rebel"],
    wants: "3 sharing partners",
    ick: "Pressure to fill an octet",
    fact: "In BF₃, boron is happy with only 6 electrons.",
  },
  {
    symbol: "C", name: "Carbon", z: 6, group: 14, period: 2, category: "nonmetal", family: "nonmetal",
    valence: 4, shells: [2, 4], en: 2.55, config: "[He] 2s² 2p²", ox: "−4 to +4", phase: "Solid", meltK: null, radius: 170, ie: 11.26,
    vibe: "The Connector",
    bio: "Four bonds at once and still emotionally available.",
    tags: ["Backbone of life", "Diamond & graphite", "Loves sharing"],
    wants: "4 electrons, shared",
    ick: "Giving electrons away",
    fact: "Diamond and graphite are both pure carbon.",
  },
  {
    symbol: "N", name: "Nitrogen", z: 7, group: 15, period: 2, category: "nonmetal", family: "nonmetal",
    valence: 5, shells: [2, 5], en: 3.04, config: "[He] 2s² 2p³", ox: "−3 to +5", phase: "Gas", meltK: 63.15, radius: 155, ie: 14.53,
    vibe: "The Committed One",
    bio: "When I commit, it's a triple bond.",
    tags: ["78% of air", "Triple bond", "Plant food"],
    wants: "3 more electrons",
    ick: "Breakups (N≡N is tough)",
    fact: "N₂'s triple bond is why air's nitrogen rarely reacts.",
  },
  {
    symbol: "O", name: "Oxygen", z: 8, group: 16, period: 2, category: "nonmetal", family: "nonmetal",
    valence: 6, shells: [2, 6], en: 3.44, config: "[He] 2s² 2p⁴", ox: "−2 (usually)", phase: "Gas", meltK: 54.36, radius: 152, ie: 13.62,
    vibe: "The Popular One",
    bio: "Everyone needs me. I only need 2 electrons.",
    tags: ["You breathe me", "Very reactive", "Magnetic O₂"],
    wants: "2 more electrons",
    ick: "Being ignored",
    fact: "Liquid O₂ sticks to a magnet (it's paramagnetic).",
  },
  {
    symbol: "F", name: "Fluorine", z: 9, group: 17, period: 2, category: "nonmetal", family: "halogen",
    valence: 7, shells: [2, 7], en: 3.98, config: "[He] 2s² 2p⁵", ox: "−1", phase: "Gas", meltK: 53.53, radius: 135, ie: 17.42,
    vibe: "The Taker",
    bio: "Top electronegativity on the app. I always get my electron.",
    tags: ["Halogen", "Toothpaste", "Strongest pull"],
    wants: "1 electron, right now",
    ick: "Sharing equally",
    fact: "Highest electronegativity of any element: 3.98.",
  },
  {
    symbol: "Ne", name: "Neon", z: 10, group: 18, period: 2, category: "noble-gas", family: "noble",
    valence: 8, shells: [2, 8], en: null, config: "[He] 2s² 2p⁶", ox: "0", phase: "Gas", meltK: 24.56, radius: 154, ie: 21.56,
    vibe: "The Glow-Up",
    bio: "Full shell, bright vibes. Not looking.",
    tags: ["Noble gas", "Neon signs", "Totally stable"],
    wants: "Nothing. 8 is enough.",
    ick: "Anyone who needs electrons",
    fact: "Its full shell keeps it a lone atom, even as a gas.",
  },
  {
    symbol: "Na", name: "Sodium", z: 11, group: 1, period: 3, category: "metal", family: "alkali",
    valence: 1, shells: [2, 8, 1], en: 0.93, config: "[Ne] 3s¹", ox: "+1", phase: "Solid", meltK: 370.95, radius: 227, ie: 5.14,
    vibe: "The Giver",
    bio: "I've got 1 electron to give. Please take it.",
    tags: ["Alkali metal", "Soft as butter", "Table salt"],
    wants: "Someone who needs 1 electron",
    ick: "Water (it gets explosive)",
    fact: "Soft enough to cut with a butter knife.",
  },
  {
    symbol: "Mg", name: "Magnesium", z: 12, group: 2, period: 3, category: "metal", family: "alkaline",
    valence: 2, shells: [2, 8, 2], en: 1.31, config: "[Ne] 3s²", ox: "+2", phase: "Solid", meltK: 923, radius: 173, ie: 7.65,
    vibe: "The Double Giver",
    bio: "Two electrons to give. Generous, a little picky.",
    tags: ["Alkaline earth", "Blinding white flame", "Light metal"],
    wants: "Takers for 2 electrons",
    ick: "Holding on to electrons",
    fact: "Burns with a blinding white light.",
  },
  {
    symbol: "Al", name: "Aluminum", z: 13, group: 13, period: 3, category: "metal", family: "post-transition",
    valence: 3, shells: [2, 8, 3], en: 1.61, config: "[Ne] 3s² 3p¹", ox: "+3", phase: "Solid", meltK: 933.44, radius: 184, ie: 5.99,
    vibe: "The Protector",
    bio: "Light, strong, and I bring my own shield.",
    tags: ["Metal", "Foil & cans", "Self-sealing"],
    wants: "Takers for 3 electrons",
    ick: "Rust jokes (I don't rust)",
    fact: "A thin oxide layer protects it from corrosion.",
  },
  {
    symbol: "Si", name: "Silicon", z: 14, group: 14, period: 3, category: "metalloid", family: "metalloid",
    valence: 4, shells: [2, 8, 4], en: 1.9, config: "[Ne] 3s² 3p²", ox: "−4, +4", phase: "Solid", meltK: 1687, radius: 210, ie: 8.15,
    vibe: "The Techie",
    bio: "Half metal, half not. I run every computer.",
    tags: ["Metalloid", "Computer chips", "Sand & glass"],
    wants: "4 sharing partners",
    ick: "Having to pick a side",
    fact: "Sand and quartz are mostly SiO₂.",
  },
  {
    symbol: "P", name: "Phosphorus", z: 15, group: 15, period: 3, category: "nonmetal", family: "nonmetal",
    valence: 5, shells: [2, 8, 5], en: 2.19, config: "[Ne] 3s² 3p³", ox: "−3, +3, +5", phase: "Solid", meltK: 317.3, radius: 180, ie: 10.49,
    vibe: "The Firestarter",
    bio: "Intense. My white form glows in the dark.",
    tags: ["Nonmetal", "Match heads", "In your DNA"],
    wants: "3 more electrons",
    ick: "Being left out in the air",
    fact: "White phosphorus is made of P₄ molecules.",
  },
  {
    symbol: "S", name: "Sulfur", z: 16, group: 16, period: 3, category: "nonmetal", family: "nonmetal",
    valence: 6, shells: [2, 8, 6], en: 2.58, config: "[Ne] 3s² 3p⁴", ox: "−2, +4, +6", phase: "Solid", meltK: 388.36, radius: 180, ie: 10.36,
    vibe: "The Misunderstood",
    bio: "Bad reputation, but I'm sweet in my S₈ ring.",
    tags: ["Nonmetal", "Yellow crystals", "Volcano regular"],
    wants: "2 more electrons",
    ick: "Being called smelly (that's H₂S)",
    fact: "Solid sulfur is made of S₈ rings.",
  },
  {
    symbol: "Cl", name: "Chlorine", z: 17, group: 17, period: 3, category: "nonmetal", family: "halogen",
    valence: 7, shells: [2, 8, 7], en: 3.16, config: "[Ne] 3s² 3p⁵", ox: "−1 (usually)", phase: "Gas", meltK: 171.65, radius: 175, ie: 12.97,
    vibe: "The Clean Freak",
    bio: "Just 1 electron away from perfect.",
    tags: ["Halogen", "Pool cleaner", "Green-yellow gas"],
    wants: "1 electron",
    ick: "Anyone who won't share or give",
    fact: "Grabs an extra electron even harder than fluorine.",
  },
  {
    symbol: "Ar", name: "Argon", z: 18, group: 18, period: 3, category: "noble-gas", family: "noble",
    valence: 8, shells: [2, 8, 8], en: null, config: "[Ne] 3s² 3p⁶", ox: "0", phase: "Gas", meltK: 83.8, radius: 188, ie: 15.76,
    vibe: "The Homebody",
    bio: "Full shell. I'd rather stay in.",
    tags: ["Noble gas", "~1% of air", "Light bulbs"],
    wants: "Nothing, thanks",
    ick: "Being asked out",
    fact: "The most common noble gas in the air.",
  },
  {
    symbol: "K", name: "Potassium", z: 19, group: 1, period: 4, category: "metal", family: "alkali",
    valence: 1, shells: [2, 8, 8, 1], en: 0.82, config: "[Ar] 4s¹", ox: "+1", phase: "Solid", meltK: 336.53, radius: 275, ie: 4.34,
    vibe: "The Wild One",
    bio: "Even quicker to give than Sodium.",
    tags: ["Alkali metal", "Bananas", "Purple flame"],
    wants: "Someone to take 1 electron",
    ick: "Being kept near water",
    fact: "Easiest electron on the app to remove: IE₁ 4.34 eV.",
  },
  {
    symbol: "Ca", name: "Calcium", z: 20, group: 2, period: 4, category: "metal", family: "alkaline",
    valence: 2, shells: [2, 8, 8, 2], en: 1.0, config: "[Ar] 4s²", ox: "+2", phase: "Solid", meltK: 1115, radius: 231, ie: 6.11,
    vibe: "The Strong One",
    bio: "I build bones. I give 2 electrons, no drama.",
    tags: ["Alkaline earth", "Bones & teeth", "Chalk"],
    wants: "Takers for 2 electrons",
    ick: "Weak commitment",
    fact: "Chalk, limestone and marble are all CaCO₃.",
  },
  {
    symbol: "Fe", name: "Iron", z: 26, group: 8, period: 4, category: "metal", family: "transition",
    valence: 2, shells: [2, 8, 14, 2], en: 1.83, config: "[Ar] 3d⁶ 4s²", ox: "+2, +3", phase: "Solid", meltK: 1811, radius: 194, ie: 7.9,
    vibe: "The Classic",
    bio: "Strong, dependable and a little magnetic.",
    tags: ["Transition metal", "Two moods: 2+ or 3+", "Steel"],
    wants: "Takers for 2 or 3 electrons",
    ick: "Water plus air (I rust)",
    fact: "Forms both Fe²⁺ and Fe³⁺ ions.",
  },
  {
    symbol: "Cu", name: "Copper", z: 29, group: 11, period: 4, category: "metal", family: "transition",
    valence: 1, shells: [2, 8, 18, 1], en: 1.9, config: "[Ar] 3d¹⁰ 4s¹", ox: "+1, +2", phase: "Solid", meltK: 1357.77, radius: 140, ie: 7.73,
    vibe: "The Conductor",
    bio: "Warm, conductive and easy to work with.",
    tags: ["Transition metal", "Electrical wires", "Ages to green"],
    wants: "Takers for 1 or 2 electrons",
    ick: "Insulators",
    fact: "Breaks the pattern: [Ar] 3d¹⁰ 4s¹, not 3d⁹ 4s².",
  },
  {
    symbol: "Zn", name: "Zinc", z: 30, group: 12, period: 4, category: "metal", family: "transition",
    valence: 2, shells: [2, 8, 18, 2], en: 1.65, config: "[Ar] 3d¹⁰ 4s²", ox: "+2", phase: "Solid", meltK: 692.68, radius: 139, ie: 9.39,
    vibe: "The Bodyguard",
    bio: "I protect steel from rust. Always 2+, no surprises.",
    tags: ["Metal", "Galvanizing", "Only one charge"],
    wants: "Takers for 2 electrons",
    ick: "Mixed signals",
    fact: "A zinc coating stops steel from rusting.",
  },
  {
    symbol: "Br", name: "Bromine", z: 35, group: 17, period: 4, category: "nonmetal", family: "halogen",
    valence: 7, shells: [2, 8, 18, 7], en: 2.96, config: "[Ar] 3d¹⁰ 4s² 4p⁵", ox: "−1 (usually)", phase: "Liquid", meltK: 265.95, radius: 183, ie: 11.81,
    vibe: "The Rebel",
    bio: "The only nonmetal that's liquid at room temp.",
    tags: ["Halogen", "Red-brown liquid", "Goes with the flow"],
    wants: "1 electron",
    ick: "Being told to solidify",
    fact: "Liquid at room temperature; it melts at 266 K.",
  },
  {
    symbol: "Ag", name: "Silver", z: 47, group: 11, period: 5, category: "metal", family: "transition",
    valence: 1, shells: [2, 8, 18, 18, 1], en: 1.93, config: "[Kr] 4d¹⁰ 5s¹", ox: "+1", phase: "Solid", meltK: 1234.93, radius: 172, ie: 7.58,
    vibe: "The Shiny One",
    bio: "Best conductor around. I like a little shine.",
    tags: ["Transition metal", "Jewelry", "Top conductor"],
    wants: "Someone to take 1 electron",
    ick: "Tarnish",
    fact: "The best electrical conductor of all metals.",
  },
  {
    symbol: "I", name: "Iodine", z: 53, group: 17, period: 5, category: "nonmetal", family: "halogen",
    valence: 7, shells: [2, 8, 18, 18, 7], en: 2.66, config: "[Kr] 4d¹⁰ 5s² 5p⁵", ox: "−1 (usually)", phase: "Solid", meltK: 386.85, radius: 198, ie: 10.45,
    vibe: "The Mysterious One",
    bio: "Shiny dark solid with a purple side.",
    tags: ["Halogen", "Purple vapor", "Iodized salt"],
    wants: "1 electron",
    ick: "Being rushed",
    fact: "Warm solid I₂ gives off violet vapor.",
  },
];
