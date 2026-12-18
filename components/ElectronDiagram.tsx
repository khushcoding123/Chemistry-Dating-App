import { useId } from "react";
import { SHELLS } from "@/data/elements";
import type { Element } from "@/lib/chemistry";

export function ElectronDiagram({
  element,
  className,
  variant = "portrait",
}: {
  element: Element;
  className?: string;
  variant?: "portrait" | "swipe";
}) {
  const id = useId();
  const shells = SHELLS[element.symbol];
  const center = 134;
  const isSwipe = variant === "swipe";
  const electronFill = isSwipe ? "#fffdfa" : `url(#${id})`;
  const nucleusRadius = isSwipe ? (shells.length > 2 ? 28 : 44) : (shells.length === 1 ? 25 : 18);

  return (
    <svg
      className={className}
      viewBox="0 0 268 268"
      role="img"
      aria-label={`${element.name} electron shells, from inner to outer: ${shells.join(", ")}`}
    >
      {!isSwipe && (
        <defs>
          <radialGradient id={id} cx="30%" cy="26%" r="78%">
            <stop stopColor="#fff3f4" />
            <stop offset=".38" stopColor="#eca1b1" />
            <stop offset=".83" stopColor="#a83b5b" />
            <stop offset="1" stopColor="#edb4c1" />
          </radialGradient>
        </defs>
      )}
      {shells.map((count, i) => {
        const outer = i === shells.length - 1;
        const spacing = isSwipe ? (shells.length > 2 ? 22 : 43) : 24;
        const radius = 112 - (shells.length - 1 - i) * spacing;
        const electronRadius = isSwipe
          ? (count > 8 ? 5 : outer ? 8.5 : 7.5)
          : (shells.length === 1 ? 13 : 4.5);
        return (
          <g key={i} data-shell={i + 1}>
            <circle cx={center} cy={center} r={radius} fill="none"
              stroke={isSwipe ? (outer ? "#d7edfa" : "#a9bfcd") : "#c0e5fa"} strokeWidth="1.45" />
            {Array.from({ length: count }, (_, j) => {
              const start = isSwipe ? -Math.PI / 2 - i * (shells.length > 2 ? 0.2 : 0) : -0.25 - i * 0.38;
              const angle = (j / count) * Math.PI * 2 + start;
              return (
                <circle key={j} data-electron="" cx={center + radius * Math.cos(angle)}
                  cy={center + radius * Math.sin(angle)} r={electronRadius} fill={electronFill}
                  stroke={isSwipe ? "none" : "#fff4f7"} strokeWidth=".65" />
              );
            })}
          </g>
        );
      })}
      <circle cx={center} cy={center} r={nucleusRadius} fill={isSwipe ? "#faf7f3" : electronFill}
        stroke={isSwipe ? "none" : "#fff4f7"} strokeWidth=".65" />
      {isSwipe && <text x={center} y={center} textAnchor="middle" dominantBaseline="central" aria-hidden="true">{element.symbol}</text>}
    </svg>
  );
}
