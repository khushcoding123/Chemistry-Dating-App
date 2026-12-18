import type { ElementProfile, Family } from "@/data/elements";

/** Each family has its own "photo" color, so the deck reads by family at a glance. */
export const familyColor: Record<Family, [string, string]> = {
  alkali: ["#ff8a5c", "#e23e57"],
  alkaline: ["#ffc152", "#ef7a26"],
  transition: ["#46c9ad", "#167a86"],
  "post-transition": ["#8fa8ff", "#4b5fd1"],
  metalloid: ["#cf9bff", "#7d44c9"],
  nonmetal: ["#5bb2ff", "#235fd6"],
  halogen: ["#6fdc94", "#169a5d"],
  noble: ["#c9c5db", "#7c7898"],
};

export const bg = (f: Family) => {
  const [a, b] = familyColor[f];
  return `linear-gradient(155deg, ${a}, ${b})`;
};

/** Simplified shell diagram. Dots represent electron counts, not paths. */
export function AtomArt({ e, portrait = false }: { e: ElementProfile; portrait?: boolean }) {
  const n = e.shells.length;
  return (
    <svg viewBox="0 0 300 300" className="atomart" role="img"
      aria-label={`${e.name} electron shells from inner to outer: ${e.shells.join(", ")}`}>
      {e.shells.map((count, i) => {
        const r = 121 - (n - i - 1) * (n > 2 ? 23 : 47);
        return (
          <g key={i} data-shell={i + 1}>
            <circle cx="150" cy="150" r={r} fill="none" stroke="#effaff" strokeOpacity={i === n - 1 ? 1 : .66} strokeWidth="1.8" />
            {Array.from({ length: count }, (_, j) => {
              const a = -Math.PI / 2 + j * 2 * Math.PI / count - (n > 2 ? i * .22 : 0);
              return <circle key={j} data-electron="" cx={150 + r * Math.cos(a)} cy={150 + r * Math.sin(a)} r={n > 2 ? 4.3 : 8} fill="#fffaf7" />;
            })}
          </g>
        );
      })}
      <circle cx="150" cy="150" r={portrait ? 26 : n > 2 ? 26 : 43} fill={portrait ? "#e79aa9" : "#fffaf7"} />
      {!portrait && <text x="150" y="151" textAnchor="middle" dominantBaseline="central" className="atomsym">{e.symbol}</text>}
    </svg>
  );
}

export function Mini({ e, size = 44 }: { e: ElementProfile; size?: number }) {
  return (
    <span
      className="mini"
      style={{ background: bg(e.family), width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {e.symbol}
    </span>
  );
}

export function PairMini({ a, b, size = 44 }: { a: ElementProfile; b: ElementProfile; size?: number }) {
  return (
    <span className="pairmini" style={{ width: size * 1.85, height: size }} aria-hidden="true">
      <Mini e={a} size={size} />
      <Mini e={b} size={size} />
    </span>
  );
}
