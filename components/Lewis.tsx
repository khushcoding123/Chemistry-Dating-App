"use client";
import { useId, useState } from "react";
import { diagrams, octetCount, round3, type Stage, type Diagram } from "@/data/lewis";
import { pretty } from "@/lib/chemistry";
function Mark({ x, y, cross }: { x: number; y: number; cross: boolean }) {
  return cross ? (
    <path
      d={`M${x - 2.4} ${y - 2.4}l4.8 4.8m-4.8 0l4.8 -4.8`}
      stroke="#2a5fae"
      strokeWidth="1.9"
    />
  ) : (
    <circle cx={x} cy={y} r="2.8" fill="#c8264f" />
  );
}
function Drawing({
  d,
  s,
  lines,
  highlight,
  select,
  selected,
  final,
}: {
  d: Diagram;
  s: Stage;
  lines: boolean;
  highlight: string;
  select: (i: number) => void;
  selected: number | null;
  final: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const xs = s.atoms.map((a) => a.x),
    ys = s.atoms.map((a) => a.y);
  const left = Math.min(...xs) - 43,
    top = Math.min(...ys) - 48,
    w = Math.max(...xs) - left + 54,
    h = Math.max(...ys) - top + 44;
  return (
    <svg
      className="lewis"
      viewBox={[left, top, w, h].join(" ")}
      role="img"
      aria-label={s.label + ". " + d.caption}
    >
      <defs>
        <marker
          id={uid}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto"
        >
          <path d="M0 0L10 5L0 10Z" fill="#c8264f" />
        </marker>
      </defs>
      {s.bonds.map((b, i) => {
        const a = s.atoms[b.a],
          z = s.atoms[b.b],
          angle = round3((Math.atan2(z.y - a.y, z.x - a.x) * 180) / Math.PI),
          len = round3(Math.hypot(z.x - a.x, z.y - a.y));
        return (
          <g key={i} transform={`translate(${a.x} ${a.y}) rotate(${angle})`}>
            {(highlight === "Bonding" ||
              selected === b.a ||
              selected === b.b) && (
              <rect
                x={len / 2 - 12}
                y={-b.order * 4 - 3}
                width="24"
                height={b.order * 8 + 6}
                rx="8"
                fill="#fde9ee"
              />
            )}
            {Array.from({ length: b.order }, (_, k) => {
              const y = (k - (b.order - 1) / 2) * 8;
              return lines ? (
                <line
                  key={k}
                  x1="17"
                  y1={y}
                  x2={len - 17}
                  y2={y}
                  stroke="#252238"
                  strokeWidth="2"
                />
              ) : (
                <g key={k}>
                  <Mark x={len / 2 - 4} y={y} cross={a.owner === "cross"} />
                  <Mark
                    x={len / 2 + 4}
                    y={y}
                    cross={(b.donated ? a : z).owner === "cross"}
                  />
                </g>
              );
            })}
          </g>
        );
      })}
      {d.ionic &&
        !final &&
        s.atoms.slice(1).map((a, i) => {
          const sign = Math.sign(a.x);
          const path = `M${sign * 18},-12 Q${a.x / 2},-49 ${a.x - sign * 25},-8`;
          return (
            <g key={i}>
              <path
                d={path}
                fill="none"
                stroke="#c8264f"
                strokeWidth="1.7"
                markerEnd={"url(#" + uid + ")"}
              />
              <circle className="traveler" r="3" fill="#c8264f">
                <animateMotion
                  path={path}
                  dur="1.1s"
                  repeatCount="1"
                  fill="freeze"
                />
              </circle>
            </g>
          );
        })}
      {s.atoms.map((a, i) => {
        const angles = s.bonds
          .filter((b) => b.a === i || b.b === i)
          .map((b) => {
            const z = s.atoms[b.a === i ? b.b : b.a];
            return Math.atan2(z.y - a.y, z.x - a.x);
          });
        const sides = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
        const clearance = (n: number) =>
          Math.min(
            Math.PI,
            ...angles.map((t) =>
              Math.acos(Math.max(-1, Math.min(1, Math.cos(t - n)))),
            ),
          );
        sides.sort((x, y) => clearance(y) - clearance(x));
        return (
          <g
            key={i}
            transform={`translate(${a.x} ${a.y})`}
            onClick={() => select(i)}
          >
            {selected === i && (
              <circle
                r="30"
                fill="none"
                stroke="#9c1b3e"
                strokeDasharray="3 3"
              />
            )}
            <text textAnchor="middle" y="7" fontSize="22" fontWeight="700">
              {a.symbol}
            </text>
            {Array.from({ length: a.lone + a.single }, (_, k) => {
              const side = sides[k],
                x = round3(Math.cos(side) * 22),
                y = round3(Math.sin(side) * 22),
                paired = k < a.lone,
                dx = round3(-Math.sin(side) * 4),
                dy = round3(Math.cos(side) * 4),
                cross = a.owner === "cross";
              return (
                <g key={k}>
                  {(highlight === "Lone" || selected === i) && (
                    <circle cx={x} cy={y} r="8" fill="#fde9ee" />
                  )}
                  <Mark
                    x={x + (paired ? dx : 0)}
                    y={y + (paired ? dy : 0)}
                    cross={cross}
                  />
                  {paired && (
                    <Mark
                      x={x - dx}
                      y={y - dy}
                      cross={d.ionic && final && k === 3 ? false : cross}
                    />
                  )}
                </g>
              );
            })}
            {a.charge !== 0 && (
              <>
                {d.ionic && (
                  <path
                    d="M-23 -28h-6v56h6m46 0h6v-56h-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                )}
                <text
                  x="29"
                  y="-23"
                  fontSize="15"
                  fill={a.charge > 0 ? "#244ac2" : "#bd252b"}
                >
                  {Math.abs(a.charge) > 1 ? Math.abs(a.charge) : ""}
                  {a.charge > 0 ? "+" : "−"}
                </text>
              </>
            )}
          </g>
        );
      })}
      {d.charge && final && (
        <>
          <path
            d={`M${left + 12} ${top + 12}h-7v${h - 24}h7m${w - 35} 0h7v-${h - 24}h-7`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <text x={left + w - 12} y={top + 19}>
            +
          </text>
        </>
      )}
    </svg>
  );
}
export function Lewis({
  id,
  compact = false,
  check = false,
  print = false,
}: {
  id: string;
  compact?: boolean;
  check?: boolean;
  print?: boolean;
}) {
  const d = diagrams[id],
    end = d.stages.at(-1)!;
  const [lines, setLines] = useState(false),
    [focus, setFocus] = useState("None"),
    [selected, setSelected] = useState<number | null>(null),
    [replay, setReplay] = useState(0);
  return (
    <figure className="diagram">
      <figcaption>
        <b>{pretty(d.formula)}</b> · {d.name}
      </figcaption>
      <div className="stages" key={replay}>
        {(compact ? [end] : d.stages).map((s) => (
          <div key={s.label}>
            <small>{s.label}</small>
            <Drawing
              d={d}
              s={s}
              lines={lines}
              selected={s === end ? selected : null}
              select={(i) => {
                if (s === end) setSelected(i);
              }}
              final={s === end}
              highlight={focus}
            />
          </div>
        ))}
      </div>
      <small>
        ● and × track electron origins
        {d.formula === "CO" ? " schematically" : ""}.
      </small>
      <p>{d.caption}</p>
      {!print && (
        <div className="controls">
          {d.ionic ? (
            <button onClick={() => setReplay((r) => r + 1)}>
              Replay transfer
            </button>
          ) : (
            <button aria-pressed={lines} onClick={() => setLines(!lines)}>
              {lines ? "Show electron pairs" : "Show bond lines"}
            </button>
          )}
          {check && (
            <>
              {["Bonding", "Lone"].map((t) => (
                <button
                  key={t}
                  aria-pressed={focus === t}
                  onClick={() => setFocus(focus === t ? "None" : t)}
                >
                  {t} pairs
                </button>
              ))}
              {end.atoms.map((a, i) => (
                <button
                  key={i}
                  onFocus={() => setSelected(i)}
                  onClick={() => setSelected(i)}
                >
                  Count {a.symbol} ({i + 1})
                </button>
              ))}
            </>
          )}
        </div>
      )}
      {selected !== null && (
        <output>
          {end.atoms[selected].symbol} counts {octetCount(end, selected)}{" "}
          electrons{d.exceptions.includes(selected) ? " · octet exception" : ""}
          .
        </output>
      )}
    </figure>
  );
}
