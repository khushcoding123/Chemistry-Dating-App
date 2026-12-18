import { AtomArt } from "./Avatar";
import { el } from "./Sheets";

export function LessonDiagram({ chapter }: { chapter: number }) {
  if (chapter === 0) return <AtomArt e={el("Ne")} portrait />;
  const labels = ["", "Sodium and chloride ions", "Bent water molecule", "Metal cations and delocalized electrons", "Hydrogen chloride with partial charges", "One magnesium ion and two chloride ions"];
  return (
    <svg viewBox="0 0 140 125" className="lesson-diagram" role="img" aria-label={labels[chapter]}>
      {chapter === 3 ? (
        <>
          <path d="M32 42h65v58H32z M53 23h65v58H53z M32 42l21-19 M97 42l21-19 M97 100l21-19 M32 100l21-19" fill="none" stroke="#935032" />
          {[[32,42],[97,42],[97,100],[32,100],[53,23],[118,23],[118,81],[53,81]].map(([x,y]) => <circle key={x + ":" + y} cx={x} cy={y} r="9" fill="#a95c31" />)}
          {[[57,51],[78,51],[69,68],[89,78],[59,91],[84,31]].map(([x,y]) => <circle key={x + ":" + y} cx={x} cy={y} r="3" fill="#8a173c" />)}
        </>
      ) : (
        <>
          {chapter === 2 && <path d="M30 88L70 52l40 36" fill="none" stroke="#a36a76" strokeWidth="6" />}
          {chapter === 4 && <path d="M40 65h60" stroke="#a36a76" strokeWidth="6" />}
          {(chapter === 1 ? [[36,65,"Na⁺"],[104,65,"Cl⁻"]] :
            chapter === 2 ? [[30,88,"H"],[70,52,"O"],[110,88,"H"]] :
            chapter === 4 ? [[35,65,"H"],[104,65,"Cl"]] :
            [[24,76,"Cl⁻"],[70,46,"Mg²⁺"],[116,76,"Cl⁻"]]).map(([x,y,text]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={chapter === 1 ? 28 : 21} fill={String(text).startsWith("Cl") ? "#246646" : "#943251"} />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill="white" fontSize="16" fontWeight="700">{text}</text>
            </g>
          ))}
          {chapter === 4 && <><text x="24" y="32" fill="#851738">δ+</text><text x="93" y="32" fill="#246646">δ−</text></>}
        </>
      )}
    </svg>
  );
}
