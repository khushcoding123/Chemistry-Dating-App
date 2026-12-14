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

/** Bohr-style portrait: nucleus, one ring per shell, outer (valence) electrons as dots. */
export function AtomArt({ e }: { e: ElementProfile }) {
  const n = e.shells.length,
    inner = 46,
    outer = 128,
    step = n > 1 ? (outer - inner) / (n - 1) : 0,
    out = e.shells[n - 1];
  return (
    <svg viewBox="0 0 300 300" className="atomart" aria-hidden="true">
      {e.shells.map((_, i) => {
        const r = inner + step * i;
        return (
          <circle
            key={i}
            cx="150"
            cy="150"
            r={r}
            fill="none"
            stroke="#fff"
            strokeOpacity={i === n - 1 ? 0.95 : 0.4}
            strokeWidth={i === n - 1 ? 3 : 2}
          />
        );
      })}
      {Array.from({ length: out }, (_, i) => {
        const r = inner + step * (n - 1),
          a = -Math.PI / 2 + (i * 2 * Math.PI) / out;
        return <circle key={i} cx={150 + r * Math.cos(a)} cy={150 + r * Math.sin(a)} r="9" fill="#fff" />;
      })}
      <circle cx="150" cy="150" r="34" fill="#fff" />
      <text x="150" y="151" textAnchor="middle" dominantBaseline="central" className="atomsym">
        {e.symbol}
      </text>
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
