"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  Heart,
  BookOpen,
  ClipboardCheck,
  Printer,
  Eye,
  Menu,
  X,
  GraduationCap,
  FlaskConical,
  LibraryBig,
  NotebookPen,
  ArrowUpRight,
  Check,
  ListChecks,
} from "lucide-react";
import { Brand, icons } from "./Identity";
import { chapters, extras } from "@/data/chapters";
import { lessons, rubricId } from "@/content";
import { read, save } from "@/lib/storage";
export function EvidenceLinks() {
  return (
    <div className="evidence">
      {chapters.map((c, i) => (
        <div key={c.slug}>
          <strong>{c.formal}</strong>
          {lessons[i].map((l) => (
            <Link key={l.id} href={"/" + c.slug + "#" + l.id}>
              {rubricId(l.id)} · {l.title}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname(),
    path = pathname.replace(/^\/|\/$/g, "");
  const [vis, setVis] = useState<string[]>([]),
    [grader, setGrader] = useState(false),
    [panel, setPanel] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    setGrader(read("grader", false));
    const seen = read<string[]>("visited", []);
    if (chapters.some((c) => c.slug === path) && !seen.includes(path)) {
      seen.push(path);
      save("visited", seen);
    }
    setVis(seen);
    menu.current?.close();
  }, [path]);
  useEffect(() => {
    document.body.classList.toggle("grader-mode", grader);
    return () => document.body.classList.remove("grader-mode");
  }, [grader]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanel(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  const title =
    chapters.find((c) => c.slug === path)?.formal ??
    extras.find(([s]) => s === path)?.[1] ??
    (path === ""
      ? "Overview"
      : path === "discover"
        ? "Discover"
        : "Element profile");
  function navLink(
    slug: string,
    title: string,
    Icon: typeof House,
    sub?: string,
  ) {
    return (
      <Link
        href={"/" + slug}
        aria-current={path === slug ? "page" : undefined}
        onClick={() => menu.current?.close()}
        key={slug}
      >
        <Icon size={18} />
        <span>
          {title}
          {sub && <small>{sub}</small>}
        </span>
        {vis.includes(slug) && <Check size={13} />}
      </Link>
    );
  }
  const nav = (
    <>
      <Brand />
      <nav className="sidenav">
        <small>WORKSPACE</small>
        {navLink("", "Overview", House)}
        {navLink("discover", "Discover elements", Heart)}
        <small>CHAPTERS</small>
        {chapters.map((c, i) =>
          navLink(c.slug, c.formal, icons[i], i + " · " + c.title),
        )}
        <small>PROJECT</small>
        {navLink("success-stories", "Success Stories", LibraryBig)}
        {navLink("sources", "Sources", BookOpen)}
        {navLink("rubric", "Self-Evaluation", ClipboardCheck)}
      </nav>
      <div className="sidefoot">
        <GraduationCap size={19} />
        Honors Chemistry
      </div>
    </>
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className="sidebar">{nav}</aside>
      <dialog ref={menu} className="menudialog" aria-label="Chapter navigation">
        <button className="close" onClick={() => menu.current?.close()}>
          <X size={18} /> Close
        </button>
        {nav}
      </dialog>
      <div className="shell">
        <header className="topbar">
          <button
            className="menubtn"
            onClick={() => menu.current?.showModal()}
            aria-label="Open navigation"
          >
            <Menu />
          </button>
          <span className="crumb">
            <FlaskConical size={17} /> Field guide <span>/</span> <b>{title}</b>
          </span>
          <div className="tools">
            <button
              role="switch"
              aria-checked={grader}
              onClick={() => {
                save("grader", !grader);
                setGrader(!grader);
                setPanel(!grader);
              }}
            >
              <Eye size={16} /> <span>Grader mode</span>
              <i className={grader ? "on" : ""} />
            </button>
            <Link href="/print" aria-label="Print edition">
              <Printer size={17} />
              <span>Print</span>
            </Link>
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer>
          Honors Chemistry · Chemical Bonding Project{" "}
          <Link href="/sources">
            Sources <ArrowUpRight size={14} />
          </Link>
        </footer>
      </div>
      <nav className="bottomnav">
        {navLink("", "Home", House)}
        {navLink("discover", "Discover", Heart)}
        <button onClick={() => menu.current?.showModal()}>
          <BookOpen size={18} />
          Chapters
        </button>
        <Link href="/attraction#e3">
          <FlaskConical size={18} />
          Tools
        </Link>
        {navLink("rubric", "Rubric", NotebookPen)}
      </nav>
      {grader && (
        <div className="graderpanel">
          {panel && (
            <section>
              <div className="between">
                <h2>Grader checklist</h2>
                <button
                  onClick={() => setPanel(false)}
                  aria-label="Close checklist"
                >
                  <X />
                </button>
              </div>
              <div onClick={() => setPanel(false)}>
                <EvidenceLinks />
              </div>
            </section>
          )}
          <button onClick={() => setPanel(!panel)} aria-expanded={panel}>
            <ListChecks size={18} /> Rubric evidence
          </button>
        </div>
      )}
    </>
  );
}
