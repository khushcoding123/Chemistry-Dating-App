/**
 * Valence rings: the site's graphic language.
 * Every element is drawn as its outer shell (a ring). How two rings relate is
 * the bond, and the relationship: overlapping rings share a pair (covalent),
 * separate rings trade an electron (ionic), a crowd of rings share one sea
 * (metallic), and a closed ring with eight dots is already complete (octet).
 * Coordinates are integers, so server and client render identical markup.
 */
export type RingKind =
  | "octet"
  | "ionic"
  | "covalent"
  | "metallic"
  | "polar"
  | "names";

type Props = {
  kind: RingKind;
  labels?: string[];
  className?: string;
  title?: string;
  /** covalent only: draw a double bond (two shared pairs) */
  double?: boolean;
};

const dot = (x: number, y: number, k: string | number, r = 7) => (
  <circle key={k} cx={x} cy={y} r={r} className="v-e" />
);

// 8 points around a circle, precomputed and rounded (no runtime trig).
const octo = (cx: number, cy: number, r: number) => {
  const d = Math.round(r * 0.7071);
  return [
    [cx, cy - r],
    [cx + d, cy - d],
    [cx + r, cy],
    [cx + d, cy + d],
    [cx, cy + r],
    [cx - d, cy + d],
    [cx - r, cy],
    [cx - d, cy - d],
  ];
};

export function Rings({ kind, labels, className, title, double }: Props) {
  const L = labels ?? [];
  const body = (() => {
    switch (kind) {
      case "octet":
        return (
          <>
            <circle cx={200} cy={130} r={108} className="v-ring" />
            <circle cx={200} cy={130} r={44} className="v-ring thin" />
            {octo(200, 130, 108).map(([x, y], i) => dot(x, y, i))}
            {dot(200, 86, "i1", 6)}
            {dot(200, 174, "i2", 6)}
            <text x={200} y={130} className="v-label">
              {L[0] ?? "Ne"}
            </text>
          </>
        );
      case "ionic":
        return (
          <>
            <g className="v-giver">
              <circle cx={96} cy={130} r={74} className="v-ring dashed" />
              <text x={96} y={130} className="v-label">
                {L[0] ?? "Na"}
                <tspan className="v-charge" dy={-26}>
                  +
                </tspan>
              </text>
            </g>
            <path d="M150 92 Q 200 40 252 84" className="v-path" />
            <g className="v-taker">
              <circle cx={304} cy={130} r={86} className="v-ring" />
              {octo(304, 130, 86).map(([x, y], i) => dot(x, y, i))}
              <text x={304} y={130} className="v-label">
                {L[1] ?? "Cl"}
                <tspan className="v-charge" dy={-26}>
                  −
                </tspan>
              </text>
            </g>
          </>
        );
      case "covalent":
        return (
          <>
            <g className="v-left">
              <circle cx={146} cy={130} r={104} className="v-ring" />
              <text x={100} y={130} className="v-label">
                {L[0] ?? "H"}
              </text>
            </g>
            <g className="v-right">
              <circle cx={254} cy={130} r={104} className="v-ring" />
              <text x={300} y={130} className="v-label">
                {L[1] ?? "Cl"}
              </text>
            </g>
            <g className="v-pair">
              {double ? (
                <>
                  {dot(188, 106, "a", 8)}
                  {dot(212, 106, "b", 8)}
                  {dot(188, 154, "c", 8)}
                  {dot(212, 154, "d", 8)}
                </>
              ) : (
                <>
                  {dot(200, 108, "a", 9)}
                  {dot(200, 152, "b", 9)}
                </>
              )}
            </g>
          </>
        );
      case "polar":
        return (
          <>
            <circle cx={140} cy={130} r={80} className="v-ring" />
            <circle cx={262} cy={130} r={112} className="v-ring" />
            {dot(204, 110, "a", 9)}
            {dot(204, 150, "b", 9)}
            <text x={110} y={130} className="v-label">
              {L[0] ?? "H"}
              <tspan className="v-charge" dy={-24}>
                δ+
              </tspan>
            </text>
            <text x={300} y={130} className="v-label">
              {L[1] ?? "F"}
              <tspan className="v-charge" dy={-24}>
                δ−
              </tspan>
            </text>
          </>
        );
      case "metallic": {
        const centers = [
          [92, 82],
          [200, 82],
          [308, 82],
          [92, 186],
          [200, 186],
          [308, 186],
        ];
        const sea = [
          [146, 60],
          [254, 104],
          [146, 134],
          [40, 134],
          [360, 134],
          [254, 162],
          [146, 210],
          [254, 228],
          [200, 134],
          [92, 236],
        ];
        return (
          <>
            {centers.map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={46} className="v-ring" />
                <text x={x} y={y} className="v-label small">
                  {L[0] ?? "Cu"}
                  <tspan className="v-charge" dy={-14}>
                    +
                  </tspan>
                </text>
              </g>
            ))}
            <g className="v-sea">{sea.map(([x, y], i) => dot(x, y, i, 6))}</g>
          </>
        );
      }
      case "names":
        return (
          <>
            {[96, 200, 304].map((x, i) => (
              <g key={x}>
                <circle cx={x} cy={130} r={70} className="v-ring" />
                <text x={x + (i === 0 ? -16 : i === 2 ? 16 : 0)} y={130} className="v-label">
                  {["O", "C", "O"][i]}
                </text>
              </g>
            ))}
            {[148, 252].map((x) => (
              <g key={x}>
                {dot(x - 8, 100, x + "a", 6)}
                {dot(x + 8, 100, x + "b", 6)}
                {dot(x - 8, 160, x + "c", 6)}
                {dot(x + 8, 160, x + "d", 6)}
              </g>
            ))}
          </>
        );
    }
  })();
  return (
    <svg
      viewBox="0 0 400 260"
      className={"rings " + kind + (className ? " " + className : "")}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {body}
    </svg>
  );
}

/** Which ring diagram belongs to which chapter. */
export const chapterRings: { kind: RingKind; labels?: string[]; title: string; double?: boolean }[] = [
  { kind: "octet", labels: ["Ne"], title: "Neon: one full ring of eight electrons" },
  { kind: "ionic", labels: ["Na", "Cl"], title: "Sodium gives one electron to chlorine" },
  { kind: "covalent", labels: ["O", "O"], double: true, title: "Two oxygen rings overlap and share two pairs" },
  { kind: "metallic", labels: ["Cu"], title: "Copper ions in a shared sea of electrons" },
  { kind: "polar", labels: ["H", "F"], title: "Fluorine pulls the shared pair closer" },
  { kind: "names", title: "Carbon dioxide: O, C, O sharing two pairs each" },
];
