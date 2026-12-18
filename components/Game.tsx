"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useReducedMotion } from "motion/react";
import { Heart, HeartCrack, X, Star, Info, Shuffle, RotateCcw, ArrowRight, Search } from "lucide-react";
import { elements, familyName, type ElementProfile } from "@/data/elements";
import { compat, rankFor, MATCH_AT } from "@/lib/match";
import { useStored, addMatch, type SavedMatch } from "@/lib/store";
import { AtomArt, Mini, bg } from "./Avatar";
import { HeartOrbit } from "./HeartOrbit";
import { Sheet, DateView, ProfileView, ScorePill, Meter, Makes, el } from "./Sheets";

type Pick = "like" | "nope" | "super";
type Rec = { sym: string; pick: Pick; score: number; superHit: boolean };
const DECK = 10;

function shuffle<T>(a: T[]) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export function ProfileCard({ e, onInfo }: { e: ElementProfile; onInfo?: () => void }) {
  return (
    <article className="pcard" aria-label={`${e.name}, ${e.vibe}`}>
      <div className="pphoto">
        <AtomArt e={e} />
        <span className="pfam">{e.name}</span>
        {onInfo && (
          <button
            className="infobtn"
            aria-label={`More about ${e.name}`}
            onPointerDownCapture={(ev) => ev.stopPropagation()}
            onClick={onInfo}
          >
            <Info size={20} />
          </button>
        )}
      </div>
      <div className="pinfo">
        <h2>
          {e.name} <span className="age" title="Atomic number">{e.z}</span>
        </h2>
        <p className="vibe">{e.vibe}</p>
        <p className="bio">{e.bio}</p>
        <ul className="tags">
          {e.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function SwipeCard({
  e,
  onPick,
  onInfo,
  reduced,
}: {
  e: ElementProfile;
  onPick: (p: Pick) => void;
  onInfo: () => void;
  reduced: boolean;
}) {
  const x = useMotionValue(0),
    rotate = useTransform(x, [-260, 260], [-14, 14]),
    like = useTransform(x, [30, 120], [0, 1]),
    nope = useTransform(x, [-120, -30], [1, 0]);
  return (
    <motion.div
      className="cardlayer front"
      drag="x"
      dragSnapToOrigin
      dragElastic={0.7}
      style={{ x, rotate, touchAction: "pan-y" }}
      initial={reduced ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      variants={{
        exit: (d: number) =>
          reduced
            ? { opacity: 0, transition: { duration: 0.15 } }
            : { x: d * 700, y: d === 0 ? -800 : 40, rotate: d * 24, opacity: 0, transition: { duration: 0.32 } },
      }}
      exit="exit"
      onDragEnd={(_, info) => {
        const off = info.offset.x,
          v = info.velocity.x;
        if (Math.abs(off) > 110 || Math.abs(v) > 550) onPick((Math.abs(off) > 110 ? off : v) > 0 ? "like" : "nope");
      }}
    >
      <ProfileCard e={e} onInfo={onInfo} />
      <motion.b className="stamp like" style={{ opacity: like }} aria-hidden="true">
        Bond
      </motion.b>
      <motion.b className="stamp nope" style={{ opacity: nope }} aria-hidden="true">
        Nope
      </motion.b>
    </motion.div>
  );
}

function Picker({ onPick }: { onPick: (s: string) => void }) {
  const [selected, setSelected] = useState("H");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const choices = elements.filter((e) => e.category !== "noble-gas");
  const profile = el(selected);
  const playable = profile.category !== "noble-gas";
  const visible = elements.filter((e) => {
    const category = filter === "all" || e.category === filter || (filter === "nonmetal" && e.category === "noble-gas");
    const query = search.trim().toLowerCase();
    return category && (e.name.toLowerCase().includes(query) || e.symbol.toLowerCase().startsWith(query) || String(e.z) === query);
  });
  return (
    <div className="page picker">
      <header className="pickerintro">
        <HeartOrbit />
        <p className="eyebrow">The element dating app</p>
        <h1>Find your<br />chemistry.</h1>
        <p className="lede">Choose an element, explore their profile, and see who you bond with.</p>
        <div className="btnrow pickeractions">
          <button className="btn primary" disabled={!playable} onClick={() => onPick(selected)}>Start Matching <ArrowRight size={18} /></button>
          <button className="btn" onClick={() => onPick(choices[Math.floor(Math.random() * choices.length)].symbol)}>
            <Shuffle size={18} aria-hidden="true" /> Surprise Me
          </button>
        </div>
      </header>
      <section className="pickerbrowse" aria-label="Browse elements">
        <div className="pickerfilters">
          <div role="group" aria-label="Filter by category">
            {[["all", "All Elements"], ["metal", "Metals"], ["nonmetal", "Nonmetals"], ["metalloid", "Metalloids"]].map(([value, label]) => (
              <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
            ))}
          </div>
          <label><Search size={17} aria-hidden="true" /><input type="search" aria-label="Search elements" placeholder="Search an element…" value={search} onChange={(event) => setSearch(event.target.value)} /></label>
        </div>
        <ul className="pickgrid" aria-label="Elements">
          {visible.map((e) => (
            <li key={e.symbol}>
              <button className="picktile" aria-label={e.name} aria-pressed={selected === e.symbol} onClick={() => setSelected(e.symbol)}>
                <small>{e.z}</small><b>{e.symbol}</b><span className="ptname">{e.name}</span>
              </button>
            </li>
          ))}
        </ul>
        {visible.length === 0 && <p role="status">No elements match your search.</p>}
      </section>
      <aside className="pickerprofile" aria-label={`Selected profile: ${profile.name}`}>
        <div className="pickerportrait">
          <div><span>{profile.z}</span><b>{profile.symbol}</b><h2>{profile.name}</h2><p>{profile.vibe}</p></div>
          <AtomArt e={profile} portrait />
        </div>
        <p>{profile.bio}</p>
        <dl><div><dt>Valence electrons</dt><dd>{profile.valence ?? "Varies"}</dd></div>
          <div><dt>Electronegativity</dt><dd>{profile.en?.toFixed(2) ?? "—"}</dd></div></dl>
        <section><h3>About Me</h3><p>{familyName[profile.family]}</p>
          {profile.symbol === "H" && <p>Hydrogen reaches a stable duet with two electrons in its first shell.</p>}
          {!playable && <p>Noble gases are available to explore in Profiles.</p>}
        </section>
      </aside>
    </div>
  );
}

export function Game() {
  const reduced = !!useReducedMotion();
  const [me, setMe] = useStored<string | null>("me", null);
  const [matches, setMatches] = useStored<SavedMatch[]>("matches", []);
  const [deck, setDeck] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const [recs, setRecs] = useState<Rec[]>([]);
  const [status, setStatus] = useState<{ text: string; tone: string; why?: string } | null>(null);
  const [pop, setPop] = useState<{ sym: string; superHit: boolean } | null>(null);
  const [usedSuper, setUsedSuper] = useState(false);
  const [dir, setDir] = useState(1);
  const [info, setInfo] = useState<string | null>(null);
  const [date, setDate] = useState<[string, string] | null>(null);
  const [ready, setReady] = useState(false);

  function newRound(m: string) {
    const ranked = rankFor(m);
    const top = ranked.slice(0, 3).map((c) => c.b);
    const rest = shuffle(ranked.slice(3).map((c) => c.b)).slice(0, DECK - 3);
    setDeck(shuffle([...top, ...rest]));
    setI(0);
    setRecs([]);
    setStatus(null);
    setUsedSuper(false);
    setPop(null);
  }

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("me");
    if (q && elements.some((e) => e.symbol === q && e.category !== "noble-gas")) {
      setMe(q);
      window.history.replaceState(null, "", "/");
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (me) newRound(me);
  }, [me]);

  const done = deck.length > 0 && i >= deck.length;
  const cur = deck[i];

  function decide(p: Pick) {
    if (!me || !cur || pop || info || date) return;
    const c = compat(me, cur),
      good = c.score >= MATCH_AT;
    let pick = p,
      superHit = false;
    if (pick === "super") {
      if (usedSuper) pick = "like";
      else {
        setUsedSuper(true);
        const best = Math.max(...deck.map((s) => compat(me, s).score));
        superHit = good && c.score === best;
      }
    }
    setDir(pick === "nope" ? -1 : pick === "super" ? 0 : 1);
    setRecs((r) => [...r, { sym: cur, pick, score: c.score, superHit }]);
    const name = el(cur).name;
    if (pick !== "nope" && good) {
      setMatches(addMatch(matches, me, cur));
      setPop({ sym: cur, superHit });
      setStatus({ tone: "good", text: `Matched with ${name}` });
    } else if (pick !== "nope")
      setStatus({ tone: "bad", text: `No spark with ${name} · ${c.score}%`, why: cur });
    else if (good) setStatus({ tone: "miss", text: `You passed on a ${c.score}% match`, why: cur });
    else setStatus({ tone: "good", text: `Good call · ${name} was ${c.score}%`, why: cur });
    setI((n) => n + 1);
  }

  const keys = useRef(decide);
  keys.current = decide;
  useEffect(() => {
    const on = (ev: KeyboardEvent) => {
      if (ev.target instanceof HTMLElement && ev.target.closest("input, textarea, dialog")) return;
      if (ev.key === "ArrowLeft") keys.current("nope");
      else if (ev.key === "ArrowRight") keys.current("like");
      else if (ev.key === "ArrowUp") keys.current("super");
      else return;
      ev.preventDefault();
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  if (!ready) return null;
  if (!me) return <Picker onPick={setMe} />;
  const M = el(me);
  const correct = recs.filter((r) => (r.pick !== "nope") === r.score >= MATCH_AT).length;
  const bonus = recs.some((r) => r.superHit) ? 2 : 0;
  const points = correct + bonus;

  const sheets = (
    <>
      <Sheet open={!!info} onClose={() => setInfo(null)} label="Profile">
        {info && <ProfileView e={el(info)} onDate={(b) => { setInfo(null); setDate([info, b]); }} />}
      </Sheet>
      <Sheet open={!!date} onClose={() => setDate(null)} label="Date details">
        {date && <DateView a={date[0]} b={date[1]} />}
      </Sheet>
    </>
  );

  const popC = pop ? compat(me, pop.sym) : null;
  const popSheet = (
    <>
      <Sheet open={!!pop} onClose={() => setPop(null)} label="It’s a match" className="matchpop">
        {pop && popC && (
          <div className="mp">
            <p className="mptitle">It’s a Match!</p>
            <p className="mpnames">You and {el(pop.sym).name} have chemistry!</p>
            <div className="mppair">
              <span className="mpphoto" style={{ background: bg(M.family) }}>
                <strong>{M.symbol}</strong><AtomArt e={M} portrait /><small>{M.vibe}</small>
              </span>
              <span className="mpphoto" style={{ background: bg(el(pop.sym).family) }}>
                <strong>{pop.sym}</strong><AtomArt e={el(pop.sym)} portrait /><small>{el(pop.sym).vibe}</small>
              </span>
              <Heart className="mpheart" aria-hidden="true" />
              <Heart className="mpspark mpspark-left" aria-hidden="true" />
              <Heart className="mpspark mpspark-right" aria-hidden="true" />
            </div>
            <ScorePill c={popC} big />
            <Meter c={popC} />
            <Makes c={popC} />
            {pop.superHit && <p className="mpsuper">Super like hit: your best date this round. +2</p>}
            <div className="btnrow">
              <button className="btn primary" onClick={() => setPop(null)} autoFocus>
                Keep swiping
              </button>
              <button
                className="btn ghost"
                onClick={() => {
                  setPop(null);
                  setDate([me, pop.sym]);
                }}
              >
                See the date
              </button>
            </div>
          </div>
        )}
      </Sheet>
    </>
  );

  if (done) {
    const ranked = deck.map((s) => compat(me, s)).sort((a, b) => b.score - a.score);
    const best = ranked[0];
    const mine = recs.filter((r) => r.pick !== "nope" && r.score >= MATCH_AT);
    const missed = recs.filter((r) => r.pick === "nope" && r.score >= MATCH_AT);
    const chip = (s: string) => {
      const c = compat(me, s);
      return (
        <li key={s}>
          <button className="pchip" onClick={() => setDate([me, s])}>
            <Mini e={el(s)} size={32} />
            <span>{el(s).name}</span>
            <b>{c.score}%</b>
          </button>
        </li>
      );
    };
    return (
      <div className="page results">
        <HeartOrbit />
        <h1>Round Over <Heart className="roundheart" aria-hidden="true" /></h1>
        <p className="bigscore">
          <b>{correct}</b>/{deck.length} good calls
          {bonus > 0 && <span className="bonus">+2 super like</span>}
        </p>
        <button className="bestdate" onClick={() => setDate([me, best.b])}>
          <span className="bdlabel">Best date for {M.name}</span>
          <span className="bdrow">
            <Mini e={M} size={48} />
            <Mini e={el(best.b)} size={48} />
            <span className="bdname">
              {el(best.b).name}
              <small>{best.bond}{best.date.formula && ` · ${best.date.formula}`}</small>
            </span>
            <ScorePill c={best} />
          </span>
        </button>
        <h2><Heart aria-hidden="true" /> Your Matches</h2>
        {mine.length ? <ul className="chiprow">{mine.map((r) => chip(r.sym))}</ul> : <p className="muted">None this round.</p>}
        <h2><HeartCrack aria-hidden="true" /> Missed Connections</h2>
        {missed.length ? <ul className="chiprow">{missed.map((r) => chip(r.sym))}</ul> : <p className="muted">None this round.</p>}
        <div className="btnrow">
          <button className="btn primary" onClick={() => newRound(me)}>
            <RotateCcw size={18} aria-hidden="true" /> Play again
          </button>
          <button className="btn" onClick={() => setMe(null)}>
            Change element
          </button>
        </div>
        {popSheet}
        {sheets}
      </div>
    );
  }

  if (!cur) return null;
  const next = deck[i + 1];

  return (
    <div className="game">
      <div className="gamebar">
        <button className="mechip" onClick={() => setMe(null)} aria-label={`You are ${M.name}. Change element`}>
          <Mini e={M} size={34} />
          <span>
            <span className="you">You’re </span>
            <b>{M.name}</b>
          </span>
        </button>
        <span className="progress" aria-label={`Card ${i + 1} of ${deck.length}`}>
          {i + 1}/{deck.length}
        </span>
        <span className="points" aria-label={`${points} points`}>
          <Heart size={16} aria-hidden="true" /> {points}
        </span>
      </div>
      <div className="deck">
        {next && (
          <div className="cardlayer under" aria-hidden="true">
            <ProfileCard e={el(next)} />
          </div>
        )}
        <AnimatePresence custom={dir} initial={false}>
          <SwipeCard key={cur + i} e={el(cur)} onPick={decide} onInfo={() => setInfo(cur)} reduced={reduced} />
        </AnimatePresence>
      </div>
      <p className={"status" + (status ? " s-" + status.tone : "")} aria-live="polite">
        {status ? status.text : `Would ${M.name} bond with ${el(cur).name}?`}
        {status?.why && (
          <button className="linkbtn" onClick={() => setDate([me, status.why!])}>
            Why?
          </button>
        )}
      </p>
      <div className="actions">
        <button className="act nope" onClick={() => decide("nope")} aria-label={`Nope: pass on ${el(cur).name}`}>
          <X size={30} strokeWidth={3} />
        </button>
        <button
          className="act super"
          onClick={() => decide("super")}
          disabled={usedSuper}
          aria-label={`Super like ${el(cur).name}: my best match this round`}
          title={usedSuper ? "One super like per round" : "Super like: your #1 match this round"}
        >
          <Star size={24} strokeWidth={2.6} />
        </button>
        <button className="act like" onClick={() => decide("like")} aria-label={`Like: bond with ${el(cur).name}`}>
          <Heart size={28} strokeWidth={2.6} />
        </button>
      </div>

      {popSheet}
      {sheets}
    </div>
  );
}
