"use client";
import { useEffect, useState } from "react";

/**
 * Sticky lesson rail: the chapter's lessons drawn as a chain of atoms.
 * The lesson in view is filled, the ones you have passed stay bonded.
 */
export function ChapterRail({
  items,
  label,
}: {
  items: { id: string; label: string; title: string }[];
  label: string;
}) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  const at = items.findIndex((i) => i.id === active);
  return (
    <nav className="chrail" aria-label={label}>
      <ol>
        {items.map((it, i) => (
          <li key={it.id} className={i < at ? "past" : i === at ? "now" : ""}>
            <a href={"#" + it.id} aria-current={i === at ? "location" : undefined}>
              <span className="railatom" aria-hidden="true" />
              <span className="raillabel">{it.label}</span>
              <span className="railtitle">{it.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
