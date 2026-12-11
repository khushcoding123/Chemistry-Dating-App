import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  FlaskConical,
  Heart,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { chapters } from "@/data/chapters";
import { lessons, rubricId } from "@/content";
import {
  element,
  cations,
  anions,
  ionString,
  pretty,
  prefixes,
} from "@/lib/chemistry";
import { Avatar, ProfileCard, Meter, Formula } from "./Identity";
import { Lewis } from "./Lewis";
import { Lattice, HeatToggle, CrissCross, NameBuilder } from "./Experiments";
import { Heatmap, Calculator } from "./Explore";
export function Table({
  headers,
  rows,
  caption,
}: {
  headers: string[];
  rows: string[][];
  caption: string;
}) {
  return (
    <div className="tablewrap">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th scope="row" key={j}>
                    {cell}
                  </th>
                ) : (
                  <td key={j}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Chat({ messages }: { messages: string[] }) {
  return (
    <div className="chat">
      {messages.map((m, i) => (
        <p key={i}>
          <b>{m.split("|")[0]}</b>
          {m.split("|")[1]}
        </p>
      ))}
    </div>
  );
}
function Phone({
  children,
  title = "Chemistry Match",
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <div className="phone">
      <div className="phonechrome" aria-hidden="true">
        <span>10:00</span>
        <i />
        ▮▮ ▰
      </div>
      <div className="phonebar">
        <ChevronLeft size={17} />
        {title}
        <Heart size={16} />
      </div>
      <div className="phonebody">{children}</div>
    </div>
  );
}
const chats: Record<string, string[]> = {
  nacl: ["Na|I have one outer electron to offer.", "Cl|That fills my shell!"],
  mgcl2: ["Mg|Two electrons available.", "Cl × 2|One for each of us."],
  h2o: [
    "O|I can share a pair with each of you.",
    "H × 2|Two electrons each? Count us in.",
  ],
  co2: ["C|Four pairs to share.", "O × 2|Two pairs with each of us."],
};
const pairs: Record<string, string[]> = {
  nacl: ["Na", "Cl"],
  mgcl2: ["Cl", "Mg", "Cl"],
  h2o: ["H", "O", "H"],
  co2: ["O", "C", "O"],
};
export const works = [
  ["H–H", "0.00", "Nonpolar covalent", "Equal pull."],
  ["H–Cl", "0.96", "Polar covalent", "H δ+ ⟼ Cl δ−."],
  [
    "O–H",
    "1.24",
    "Polar covalent",
    "O is δ−. In bent water the two dipoles add.",
  ],
  ["Na–Cl", "2.23", "Ionic", "Salt is a lattice of full-charge ions."],
];
const workedNames = [
  [
    "NaCl",
    "sodium chloride",
    "Name Na⁺ first.",
    "Change chlorine to chloride. One charge of each sign balances.",
  ],
  [
    "FeCl3",
    "iron(III) chloride",
    "Three Cl⁻ contribute −3. One Fe must supply +3.",
    "Use (III) after iron. FeCl₂ instead contains iron(II).",
  ],
  [
    "CaCO3",
    "calcium carbonate",
    "Identify Ca²⁺ and the intact carbonate ion, CO₃²⁻.",
    "Their charges cancel one to one. Keep both ion names.",
  ],
  [
    "CO2",
    "carbon dioxide",
    "One carbon takes no prefix.",
    "Two oxygens give di- + oxide.",
  ],
  [
    "N2O4",
    "dinitrogen tetroxide",
    "Two nitrogen atoms give dinitrogen.",
    "Four oxygen atoms give tetra- + oxide. Drop the a in tetroxide.",
  ],
  [
    "CO",
    "carbon monoxide",
    "One carbon keeps its name.",
    "One oxygen needs mono-. Drop its last o before oxide.",
  ],
];
function Visual({ id, print }: { id: string; print: boolean }) {
  if (id.includes("-")) {
    const key = id.split("-")[1];
    return (
      <Phone title="Match thread">
        <div className="matchhead">
          <div className="slots">
            {pairs[key].map((s, i) => (
              <Avatar symbol={s} key={i} />
            ))}
          </div>
          <h3>{key === "mgcl2" ? "Group Match!" : "It’s a Match!"}</h3>
        </div>
        <Chat messages={chats[key]} />
        <Lewis id={key} print={print} />
      </Phone>
    );
  }
  switch (id) {
    case "o1":
      return (
        <Phone title="Onboarding">
          <div className="welcome">
            <Sparkles size={36} />
            <h3>What brings you here?</h3>
            <p>A lower-energy arrangement.</p>
            <div className="shellring">
              <i />
              <b>◎</b>
            </div>
            <strong>Full shell · Profile goal</strong>
          </div>
        </Phone>
      );
    case "o2":
      return (
        <Phone title="Element profile">
          <ProfileCard e={element("Ne")} />
        </Phone>
      );
    case "o3":
      return (
        <Phone title="Profile updates">
          {[
            ["Na", "Na⁺", "lost 1", "Ne"],
            ["Cl", "Cl⁻", "gained 1", "Ar"],
            ["Mg", "Mg²⁺", "lost 2", "Ne"],
            ["O", "O²⁻", "gained 2", "Ne"],
          ].map(([s, ion, change, noble]) => (
            <div className="update" key={s}>
              <Avatar symbol={s} />
              <div>
                <b>
                  {s} → {ion}
                </b>
                <small>
                  {element(s).config} · {change} e⁻
                </small>
                <small>
                  {element(noble).config} · matches {noble} ✓
                </small>
              </div>
            </div>
          ))}
        </Phone>
      );
    case "i1":
    case "c1":
      return (
        <Phone title="Pair preview">
          {(id === "i1" ? ["Na", "Cl"] : ["H", "O"]).map((s) => (
            <div className="update" key={s}>
              <Avatar symbol={s} />
              <div>
                <b>{element(s).name}</b>
                <small>
                  {element(s).category} · {element(s).valence} valence e⁻
                </small>
              </div>
            </div>
          ))}
          <div className="readout">
            {id === "i1"
              ? "Giver & taker · Ionic"
              : "Sharing partners · Covalent"}
          </div>
        </Phone>
      );
    case "i3":
      return (
        <Table
          headers={["Atom", "Group", "Valence", "Change", "Ion"]}
          rows={["Na", "Mg", "Al", "O", "Cl"].map((s) => {
            const e = element(s);
            return [
              s,
              String(e.group),
              String(e.valence),
              e.category === "metal"
                ? "Lose " + e.valence
                : "Gain " + (8 - e.valence!),
              e.ions,
            ];
          })}
          caption="Valence electron ledger"
        />
      );
    case "i4":
      return <Lattice print={print} />;
    case "c3":
      return <Lewis id="h2o" compact check print={print} />;
    case "c4":
      return <Lewis id="co2" compact check print={print} />;
    case "c5":
      return (
        <Phone title="Relationship status">
          {[
            ["—", "Dating", "1 pair · single"],
            ["═", "In a relationship", "2 pairs · double"],
            ["≡", "Married", "3 pairs · triple"],
          ].map(([line, t, c]) => (
            <div className="update" key={t}>
              <b className="bondicon">{line}</b>
              <div>
                <b>{t}</b>
                <small>{c}</small>
              </div>
            </div>
          ))}
          <Lewis id="n2" check print={print} />
        </Phone>
      );
    case "c6":
      return <HeatToggle />;
    case "m1":
      return (
        <Phone title="Copper group house">
          <div className="groupavatars">
            {Array.from({ length: 12 }, (_, i) => (
              <Avatar symbol="Cu" key={i} />
            ))}
          </div>
          <Chat
            messages={[
              "Cu|Room for another electron?",
              "Cu|The whole house shares them.",
            ]}
          />
        </Phone>
      );
    case "m2":
      return <Lattice metal print={print} />;
    case "e1":
      return (
        <Phone title="Attraction scores">
          {["F", "O", "Na"].map((s) => (
            <div key={s} className="update">
              <Avatar symbol={s} />
              <Meter e={element(s)} />
            </div>
          ))}
        </Phone>
      );
    case "e2":
      return <Heatmap />;
    case "e3":
      return <Calculator />;
    case "n1":
      return <CrissCross print={print} />;
    case "n2":
      return (
        <Phone title="Guest list">
          <Chat
            messages={[
              "N|Table for two nitrogens.",
              "O|Four oxygens joining.",
              "Guest list|N₂O₄ · dinitrogen tetroxide",
            ]}
          />
        </Phone>
      );
  }
}
function Supplement({ id, print }: { id: string; print: boolean }) {
  if (id === "c4")
    return (
      <div className="minigrid">
        {["bf3", "pcl5", "sf6", "no2"].map((key) => (
          <Lewis key={key} id={key} check print={print} />
        ))}
      </div>
    );
  if (id === "c5")
    return (
      <>
        <h3>One donor, two electrons</h3>
        <Chat
          messages={[
            "H⁺|I arrive without electrons.",
            "NH₃|My lone pair can form our bond.",
          ]}
        />
        <div className="minigrid">
          <Lewis id="nh4" print={print} />
          <div>
            <Lewis id="cl2" print={print} />
            <Lewis id="hcl" print={print} />
          </div>
        </div>
        <Link href="/attraction#e3">Compare the pull of H and Cl →</Link>
      </>
    );
  if (id === "e3")
    return (
      <Table
        headers={["Pair", "ΔEN", "Prediction", "Interpretation"]}
        rows={works}
        caption="Worked compatibility examples"
      />
    );
  if (id === "n1" || id === "n2") {
    const ionic = id === "n1";
    return (
      <>
        <div className="examplegrid">
          {(ionic ? workedNames.slice(0, 3) : workedNames.slice(3)).map(
            ([f, n, ...steps]) => (
              <article className="panel" key={f}>
                <h3>
                  <Formula f={f} />
                </h3>
                <b>{n}</b>
                <ol>
                  {steps.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ol>
              </article>
            ),
          )}
        </div>
        {ionic ? (
          <Table
            caption="Common polyatomic ions · project specification §5.4"
            headers={["Ion", "Name", "Charge"]}
            rows={[...cations, ...anions]
              .filter((i) => i.poly)
              .map((i) => [pretty(ionString(i)), i.name, String(i.charge)])}
          />
        ) : (
          <Table
            caption="Molecular prefixes · OpenStax, Chemistry 2e §2.7"
            headers={["Count", "Prefix", "Count", "Prefix"]}
            rows={prefixes
              .slice(1, 6)
              .map((p, i) => [
                String(i + 1),
                p + "-",
                String(i + 6),
                prefixes[i + 6] + "-",
              ])}
          />
        )}
      </>
    );
  }
  return null;
}
export function Chapter({
  num,
  print = false,
}: {
  num: number;
  print?: boolean;
}) {
  const c = chapters[num],
    Head = print ? "h2" : "h1",
    prev = chapters[num - 1],
    next = chapters[num + 1];
  return (
    <article className={"chapter " + (print ? "printchapter" : "")}>
      <div className={"pagehead " + c.tone}>
        <div className="eyebrow">
          CHAPTER {String(num).padStart(2, "0")} <span> / </span>{" "}
          {c.formal.toUpperCase()}
        </div>
        <Head>{c.title}</Head>
        <p>{c.intro}</p>
        <div className="controls">
          {Array.from(new Set(lessons[num].map((l) => rubricId(l.id)))).map(
            (r) => (
              <a
                className="pill"
                href={"#" + lessons[num].find((l) => rubricId(l.id) === r)!.id}
                key={r}
              >
                {r}
              </a>
            ),
          )}
        </div>
      </div>
      {num === 5 && (
        <div className="panel">
          <h3>Which naming rules?</h3>
          <p>
            Metal or ammonium cation → identify the ions. Two nonmetals in a
            binary molecular compound → count the atoms.
          </p>
          <b>NH₄Cl is ionic because NH₄⁺ is a polyatomic cation.</b>
        </div>
      )}
      {lessons[num].map((l) => (
        <section id={l.id} key={l.id} className="lesson">
          <div
            className={
              "storyrow " + (["e2", "e3"].includes(l.id) ? "wide" : "")
            }
          >
            <div className="visual">
              <Visual id={l.id} print={print} />
            </div>
            <div className="science">
              <div className="eyebrow">
                <FlaskConical size={15} /> THE SCIENCE
              </div>
              <small className="rubrictag">
                Rubric · {c.formal} · {rubricId(l.id)}
              </small>
              <h2>{l.title}</h2>
              <p>{l.body}</p>
              {l.claims.map((cl) => (
                <p className="claim" key={cl.claim}>
                  <strong>{cl.claim}</strong> because {cl.because}
                </p>
              ))}
              {l.note && <aside className="note">{l.note}</aside>}
            </div>
          </div>
          <Supplement id={l.id} print={print} />
        </section>
      ))}
      {num === 5 && !print && <NameBuilder />}
      {!print && (
        <nav className="pager">
          <Link href={prev ? "/" + prev.slug : "/"}>
            <ArrowLeft size={16} /> {prev?.title ?? "Overview"}
          </Link>
          <Link href={next ? "/" + next.slug : "/success-stories"}>
            {next?.title ?? "Success Stories"} <ArrowRight size={16} />
          </Link>
        </nav>
      )}
    </article>
  );
}
