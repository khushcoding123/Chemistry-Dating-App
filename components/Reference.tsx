import { Table } from "./Lessons";
import { Avatar, Formula } from "./Identity";
const examples = [
  [
    "NaCl",
    "sodium chloride",
    "Na",
    "Cl",
    "Ionic",
    "We season your fries.",
    "Table salt is an extended crystal of sodium and chloride ions.",
  ],
  [
    "H2O",
    "water",
    "H",
    "O",
    "Molecular",
    "Two bonds, one very good solvent.",
    "Its bent shape and polar bonds help water surround dissolved ions.",
  ],
  [
    "CO2",
    "carbon dioxide",
    "C",
    "O",
    "Molecular",
    "We put the fizz in soda.",
    "Dissolved carbon dioxide escapes as bubbles when pressure drops.",
  ],
  [
    "N2",
    "nitrogen",
    "N",
    "N",
    "Molecular",
    "A triple bond keeps us together.",
    "About 78% of dry air consists of nitrogen molecules.",
  ],
  [
    "CaCO3",
    "calcium carbonate",
    "Ca",
    "C",
    "Ionic",
    "We built this shell.",
    "Calcium and carbonate ions form minerals in limestone and many shells.",
  ],
  [
    "Cu",
    "copper",
    "Cu",
    "Cu",
    "Metallic",
    "We keep the lights on.",
    "Mobile electrons carry current through copper wiring.",
  ],
];
const comparisons = [
  [
    "Who bonds?",
    "Often metal + nonmetal, yielding opposite ions.",
    "Nonmetals, which can both attract a shared pair.",
    "Metal atoms with overlapping valence states.",
  ],
  [
    "Valence electrons",
    "Transferred in the ion-formation model.",
    "Shared between bonded nuclei.",
    "Delocalized throughout the metal.",
  ],
  [
    "Particles",
    "Cations and anions with balancing charges.",
    "Neutral molecules held together internally by bonds.",
    "Positive cores in a mobile electron sea.",
  ],
  [
    "Structure",
    "Repeating lattice maximizes unlike-charge attractions.",
    "Separate molecules retain their identity.",
    "Cores pack together within shared electron density.",
  ],
  [
    "Melting point",
    "Often high because ion attractions are strong.",
    "Often low because intermolecular forces are weaker.",
    "Often high because the cores attract the electron sea.",
  ],
  [
    "Conducts as a solid?",
    "Poorly because ions are fixed.",
    "Usually poorly because no charge carriers move.",
    "Yes, because electrons are mobile.",
  ],
  [
    "Melted or dissolved?",
    "Conducts when ions can move.",
    "Usually poorly unless ions form in solution.",
    "Molten metal conducts through mobile electrons.",
  ],
  [
    "Hammer test",
    "Cracks because shifted like charges repel.",
    "Often soft because molecules can shift.",
    "Bends because electrons hold sliding layers together.",
  ],
  ["Examples", "NaCl, MgCl₂", "H₂O, CO₂", "Cu, Fe"],
];
export function Stories({ print = false }: { print?: boolean }) {
  const H = print ? "h2" : "h1";
  return (
    <section>
      <div className="pagehead">
        <small className="eyebrow">IN THE REAL WORLD</small>
        <H>Success Stories</H>
        <p>
          From a grain of salt to a copper wire, the particles tell the story.
        </p>
      </div>
      <div className="examplegrid">
        {examples.map(([f, n, a, b, type, quote, why]) => (
          <article className="panel" key={f}>
            <div className="slots">
              <Avatar symbol={a} />
              <Avatar symbol={b} />
            </div>
            <small className="eyebrow">{type}</small>
            <h3>
              <Formula f={f} /> · {n}
            </h3>
            <blockquote>“{quote}”</blockquote>
            <p>{why}</p>
          </article>
        ))}
      </div>
      <Table
        caption="Three ways to bond"
        headers={["Property", "Ionic", "Molecular covalent", "Metallic"]}
        rows={comparisons}
      />
      <p>
        Bonding brings particles into a lower-energy arrangement. Where the
        electrons can move helps explain what a material does. That is why
        copper carries current as a solid, while salt needs mobile ions.
      </p>
    </section>
  );
}
const sources = [
  [
    "“Unit 1 – Basic Bonding.”",
    "Class slides, “Ionic/Covalent Bonding Notes,” slides 2–11 and 21–22. Valence shells, ion signs, ionic and covalent bonding.",
    "",
  ],
  [
    "“Chemical Bonding Project (Test Grade).”",
    "Assignment handout and scoring rubric. Required topics, presentation choices and self-evaluation.",
    "",
  ],
  [
    "Chemistry Match: Full Project Specification.",
    "Project brief, §§5–6. Element data, sample polarity cutoffs and test cases.",
    "",
  ],
  ...[
    ["2-7-chemical-nomenclature", "2.7, Chemical Nomenclature"],
    ["7-1-ionic-bonding", "7.1, Ionic Bonding"],
    ["7-2-covalent-bonding", "7.2, Covalent Bonding"],
    ["7-3-lewis-symbols-and-structures", "7.3, Lewis Symbols and Structures"],
    ["10-5-the-solid-state-of-matter", "10.5, The Solid State of Matter"],
  ].map(([url, section]) => [
    "Flowers, Paul, et al. Chemistry 2e.",
    "OpenStax, 2019. Section " + section + ".",
    "https://openstax.org/books/chemistry-2e/pages/" + url,
  ]),
  [
    "Royal Society of Chemistry. Periodic Table.",
    "Element properties and group trends.",
    "https://periodic-table.rsc.org/",
  ],
];
export function Sources({ print = false }: { print?: boolean }) {
  const H = print ? "h2" : "h1";
  return (
    <section>
      <div className="pagehead">
        <small className="eyebrow">REFERENCE DESK</small>
        <H>Sources</H>
        <p>
          References for the explanations, element data and naming conventions.
        </p>
      </div>
      <ol className="sources">
        {sources.map(([title, info, url]) => (
          <li key={title + info}>
            <b>{title}</b> {info} {url && <a href={url}>Read source ↗</a>}
          </li>
        ))}
      </ol>
      <div className="note">
        The polarity thresholds come from the project brief. Confirm your class
        convention before self-evaluation. The assigned textbook edition and
        pages were not supplied.
      </div>
      <p>
        Illustrations and Lewis diagrams drawn for this project. Interface icons
        from Lucide.
      </p>
    </section>
  );
}
