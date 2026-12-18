"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Atom, BookOpen, Flame, Heart, Search, Shuffle, UserRound } from "lucide-react";
import { elements } from "@/data/elements";
import { Brand } from "./Identity";
import { ElementProfile, matchingHref } from "./ElementProfile";
import styles from "./Home.module.css";

const navigation = [
  { label: "Swipe", href: "/discover", Icon: Flame },
  { label: "Matches", href: "/success-stories", Icon: Heart },
  { label: "Profiles", href: "/#profiles", Icon: UserRound },
  { label: "Learn", href: "/learn", Icon: BookOpen },
];

export function HomeNavigation({ onSwipe = false, onLearn = false }: { onSwipe?: boolean; onLearn?: boolean }) {
  return (
    <header className={`${styles.theme} ${styles.header}${onSwipe ? ` ${styles.swipeHeader}` : ""}`}>
      <div className={styles.headerInner}>
        <Brand className={styles.brand} mark={<Atom aria-hidden="true" />} />
        <nav aria-label="Main navigation" className={styles.nav}>
          {navigation.map(({ label, href, Icon }) => (
            <Link key={label} href={href} className={(onLearn ? label === "Learn" : label === "Swipe") ? styles.swipe : undefined} aria-current={((onSwipe && label === "Swipe") || (onLearn && label === "Learn")) ? "page" : undefined}>
              <Icon aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

const filters = [
  { value: "all", label: "All Elements" },
  { value: "metal", label: "Metals" },
  { value: "nonmetal", label: "Nonmetals" },
  { value: "metalloid", label: "Metalloids" },
] as const;
type Filter = (typeof filters)[number]["value"];

// The reference puts noble gases after the main grid, with the same tiles.
const catalog = [
  ...elements.filter((e) => e.category !== "noble-gas" && e.symbol !== "Zn"),
  ...elements.filter((e) => e.category === "noble-gas" || e.symbol === "Zn"),
];

function HeroAtom() {
  return (
    <svg className={styles.heroAtom} viewBox="0 0 280 260" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.7">
        <ellipse cx="140" cy="130" rx="133" ry="44" transform="rotate(-11 140 130)" />
        <ellipse cx="140" cy="130" rx="133" ry="44" transform="rotate(51 140 130)" />
        <ellipse cx="140" cy="130" rx="133" ry="44" transform="rotate(-62 140 130)" />
      </g>
      <g fill="currentColor">
        <circle cx="37" cy="174" r="8" />
        <circle cx="152" cy="35" r="8" />
        <circle cx="213" cy="228" r="8" />
      </g>
      <Heart x="113" y="105" width="54" height="54" fill="currentColor" stroke="none" transform="rotate(-10 140 130)" />
    </svg>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(elements[0]);
  const preview = useRef<HTMLDivElement>(null);
  const query = search.trim().toLowerCase();
  const visible = catalog.filter((e) => {
    const inCategory = filter === "all" || e.category === filter ||
      (filter === "nonmetal" && e.category === "noble-gas");
    return inCategory && (e.name.toLowerCase().includes(query) ||
      e.symbol.toLowerCase().startsWith(query) || String(e.z) === query);
  });

  function select(element: (typeof elements)[number]) {
    setSelected(element);
    if (window.matchMedia("(max-width: 760px)").matches) {
      preview.current?.scrollIntoView({ block: "start" });
    }
  }

  function surprise() {
    const pool = visible.filter((e) => e !== selected);
    if (pool.length) select(pool[Math.floor(Math.random() * pool.length)]);
  }

  return (
    <div className={`${styles.theme} ${styles.start}`}>
      <div className={styles.layout}>
        <section className={styles.intro} aria-labelledby="start-heading">
          <p className={styles.eyebrow}>The element dating app</p>
          <h1 id="start-heading">Find your<br /><span>chemistry.</span></h1>
          <p className={styles.subtitle}>Choose an element, explore their profile, and see who you bond with.</p>
          <div className={styles.actions}>
            <Link className={styles.startButton} href={matchingHref(selected)}>
              Start Matching <ArrowRight aria-hidden="true" />
            </Link>
            <button className={styles.surprise} onClick={surprise} disabled={!visible.some((e) => e !== selected)}>
              <Shuffle aria-hidden="true" /> Surprise Me
            </button>
          </div>
          <HeroAtom />
        </section>

        <section className={styles.browser} id="profiles" aria-label="Browse element profiles">
          <div className={styles.toolbar}>
            <div className={styles.filters} role="group" aria-label="Filter by category">
              {filters.map(({ value, label }) => (
                <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
                  {label}
                </button>
              ))}
            </div>
            <label className={styles.search}>
              <Search aria-hidden="true" />
              <input type="search" aria-label="Search elements" placeholder="Search an element…" value={search} onChange={(event) => setSearch(event.target.value)} />
            </label>
          </div>
          <ul className={styles.tiles}>
            {visible.map((e) => (
              <li key={e.symbol}>
                <button aria-pressed={e === selected} aria-label={e.name} onClick={() => select(e)}>
                  <span className={styles.tileNumber}>{e.z}</span>
                  <span className={styles.tileSymbol}>{e.symbol}</span>
                  <span>{e.name}</span>
                </button>
              </li>
            ))}
          </ul>
          {visible.length === 0 && <p role="status">No elements match your search.</p>}
        </section>

        <div className={styles.preview} ref={preview}>
          <ElementProfile element={selected} />
        </div>
      </div>
    </div>
  );
}
