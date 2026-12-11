import { element, pretty, parseFormula, type Element } from "@/lib/chemistry";
import { chapters } from "@/data/chapters";
import {
  Atom,
  ArrowUpRight,
  Heart,
  Layers3,
  Network,
  Orbit,
  Magnet,
  Tags,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
export const icons = [Orbit, Layers3, Network, Atom, Magnet, Tags];
export function Formula({ f, spoken }: { f: string; spoken?: string }) {
  return (
    <span aria-label={spoken ?? pretty(f)}>
      {parseFormula(f).map((s, i) =>
        s.startsWith("^") ? (
          <sup key={i}>{s.slice(1).replace("-", "−")}</sup>
        ) : /^\d/.test(s) ? (
          <sub key={i}>{s}</sub>
        ) : (
          <span key={i}>{s}</span>
        ),
      )}
    </span>
  );
}
export function Brand() {
  return (
    <Link className="brand" href="/">
      <span className="brandmark">
        <Atom size={27} />
      </span>
      <span>
        Chemistry<span className="brandsecond"> Match</span>
      </span>
    </Link>
  );
}
export function Avatar({ symbol }: { symbol: string }) {
  const e = element(symbol);
  return <span className={"avatar " + e.category}>{symbol}</span>;
}
export function Meter({ e }: { e: Element }) {
  return (
    <div className="meter">
      <small>
        Attraction Score <strong>{e.en?.toFixed(2) ?? "No score"}</strong>
      </small>
      {e.en !== null && (
        <meter
          aria-label={e.name + " electronegativity"}
          min="0"
          max="4"
          value={e.en}
        />
      )}
    </div>
  );
}
export function ProfileCard({ e }: { e: Element }) {
  return (
    <article className={"profile " + e.category}>
      <div className="between">
        <Avatar symbol={e.symbol} />
        <span className="pill">
          {e.category === "noble-gas" ? "Not looking" : e.category}
        </span>
      </div>
      <h2>{e.name}</h2>
      <p>“{e.bio}”</p>
      <div className="stats">
        <span>
          <b>{e.valence ?? "Varies"}</b>Valence e⁻
        </span>
        <span>
          <b>{e.group}</b>Group
        </span>
        <span>
          <b>{e.period}</b>Period
        </span>
      </div>
      {e.valence !== null && (
        <div
          className="symbol"
          role="img"
          aria-label={e.name + " with " + e.valence + " valence dots"}
        >
          {e.symbol}
          {["top", "right", "bottom", "left"].map((side, i) => (
            <small key={side} className={side}>
              {(e.valence ?? 0) > i ? "•" : ""}
              {(e.valence ?? 0) > 4 + i ? "•" : ""}
            </small>
          ))}
        </div>
      )}
      <Meter e={e} />
      <dl>
        <dt>Looking for</dt>
        <dd>{e.looking}</dd>
        {e.dealbreaker && (
          <>
            <dt>Dealbreaker</dt>
            <dd>{e.dealbreaker}</dd>
          </>
        )}
        <dt>Electron configuration</dt>
        <dd>{e.config}</dd>
        <dt>Common ions</dt>
        <dd>{e.ions}</dd>
      </dl>
    </article>
  );
}
export function Mascot({
  symbol,
  x,
  y,
  r,
  fill,
  tilt = 0,
}: {
  symbol: string;
  x: number;
  y: number;
  r: number;
  fill: string;
  tilt?: number;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${tilt}) scale(${r / 50})`}
      stroke="#302047"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M-20 43q-2 13-8 19l-9-2m51-16q5 14 12 18l10-3" fill="none" />
      <circle r="49" fill={fill} />
      <path d="M-46 -3q-17 -4-19 -18m112 21q13-3 19-14" fill="none" />
      <text
        x="0"
        y="-13"
        textAnchor="middle"
        fontWeight="700"
        fontSize="24"
        stroke="none"
        fill="#302047"
      >
        {symbol}
      </text>
      <ellipse cx="-12" cy="4" rx="3.3" ry="5.3" fill="#302047" />
      <ellipse cx="12" cy="4" rx="3.3" ry="5.3" fill="#302047" />
      <path d="M-9 17q9 11 18-1" fill="none" />
      <ellipse cx="-24" cy="14" rx="6" ry="3" fill="#e894a3" stroke="none" />
      <ellipse cx="24" cy="14" rx="6" ry="3" fill="#e894a3" stroke="none" />
    </g>
  );
}
export function CoverArt() {
  return (
    <svg
      className="coverart"
      viewBox="0 0 430 295"
      role="img"
      aria-label="Sodium and chlorine orbit one another beside a shared match heart."
    >
      <defs>
        <pattern
          id="dot-grid"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.2" fill="#a99cc4" />
        </pattern>
      </defs>
      <rect width="430" height="295" rx="26" fill="url(#dot-grid)" />
      <g fill="none" stroke="#ad96d5" strokeWidth="1.5">
        <ellipse
          cx="205"
          cy="146"
          rx="177"
          ry="78"
          transform="rotate(-19 205 146)"
        />
        <ellipse
          cx="205"
          cy="146"
          rx="157"
          ry="61"
          transform="rotate(29 205 146)"
          strokeDasharray="5 8"
        />
      </g>
      <Mascot symbol="Na" x={119} y={168} r={57} fill="#ffc972" tilt={-13} />
      <Mascot symbol="Cl" x={288} y={110} r={67} fill="#a8d8ff" tilt={11} />
      <path
        d="M190 83c-17-12-18-25-9-28 6-3 11 1 13 6 5-7 13-6 16 0 4 9-7 17-20 22z"
        fill="#f59cbc"
        stroke="#452652"
        strokeWidth="2"
      />
      {[
        [58, 56],
        [341, 212],
        [191, 243],
      ].map(([x, y]) => (
        <path
          key={x}
          d={`M${x} ${y - 8}q0 8 8 8q-8 0-8 8q0-8-8-8q8 0 8-8z`}
          fill="#7c49ba"
        />
      ))}
      <circle cx="381" cy="155" r="5" fill="#ffc972" stroke="#43264f" />
      <circle cx="78" cy="217" r="4" fill="#ac8bdf" />
    </svg>
  );
}
export function ChapterCards() {
  return (
    <div className="chapters">
      {chapters.map((c, i) => {
        const Icon = icons[i];
        return (
          <Link
            className={"chaptercard " + c.tone}
            href={"/" + c.slug}
            key={c.slug}
          >
            <div className="between">
              <span className="tileicon">
                <Icon size={25} />
              </span>
              <ArrowUpRight size={19} />
            </div>
            <small>
              Chapter {String(i).padStart(2, "0")} · {c.formal}
            </small>
            <h3>{c.title}</h3>
            <span className="cardmeta">
              {["O1–O3", "I1–I4", "C1–C6", "M1–M2", "E1–E3", "N1–N2"][i]}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
export function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <div className="eyebrow">
            <span className="dot" /> HONORS CHEMISTRY
          </div>
          <h1>
            Chemistry <em>Match</em>
            <span className="period">.</span>
          </h1>
          <h2>Everyone’s just looking for a full shell.</h2>
          <p>
            A chemical-bonding love story in five chapters. Meet the elements,
            follow their electrons, and discover what holds matter together.
          </p>
          <div className="controls">
            <Link className="primary" href="/how-it-works">
              How it works <ArrowRight size={18} />
            </Link>
            <Link className="secondary" href="/discover">
              <Heart size={17} /> Start swiping
            </Link>
          </div>
        </div>
        <CoverArt />
      </div>
      <div className="previewstrip">
        {["Na", "Cl", "Ne"].map((s) => (
          <Link href={"/profile/" + s} key={s}>
            <Avatar symbol={s} />
            <span>
              <b>{element(s).name}</b>
              <small>
                {s === "Na"
                  ? "One to give"
                  : s === "Cl"
                    ? "One to gain"
                    : "Already complete"}
              </small>
            </span>
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
      <div className="sectionhead">
        <div>
          <small className="eyebrow">THE FIELD GUIDE</small>
          <h2>Explore the chapters</h2>
        </div>
        <span>6 chapters</span>
      </div>
      <ChapterCards />
    </>
  );
}
