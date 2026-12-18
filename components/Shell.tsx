"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Printer, Eye, Menu, X, Check, ListChecks } from "lucide-react";
import { Brand } from "./Identity";
import { HomeNavigation } from "./Home";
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
  const chapterIndex = chapters.findIndex((c) => c.slug === path);
  const close = () => menu.current?.close();
  const projectLinks: [string, string][] = [["success-stories", "Couples Who Made It"]];
  const tools = (
    <div className="masttools">
      <button
        role="switch"
        aria-checked={grader}
        className="graderswitch"
        onClick={() => {
          save("grader", !grader);
          setGrader(!grader);
          setPanel(!grader);
        }}
      >
        <Eye size={16} aria-hidden="true" /> <span>Show rubric evidence</span>
        <i className={grader ? "on" : ""} />
      </button>
      <Link href="/print" className="teacherlink">
        <Printer size={16} aria-hidden="true" /> Teacher’s edition
      </Link>
    </div>
  );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {path === "" || path === "discover" || path === "learn" ? (
        <HomeNavigation onSwipe={path === "discover"} onLearn={path === "learn"} />
      ) : (
        <header className="mast">
          <Brand />
          <nav className="chain" aria-label="Chapters">
            {chapters.map((c, i) => (
              <span key={c.slug} className="chainlink">
                {i > 0 && (
                  <i
                    className={
                      "bondline" +
                      (vis.includes(c.slug) && vis.includes(chapters[i - 1].slug)
                        ? " made"
                        : "")
                    }
                    aria-hidden="true"
                  />
                )}
                <Link
                  href={"/" + c.slug}
                  className={
                    "atom " + c.tone + (vis.includes(c.slug) ? " seen" : "")
                  }
                  aria-current={path === c.slug ? "page" : undefined}
                >
                  <span aria-hidden="true">{i}</span>
                  <span className="atomtip">
                    <span className="visually-hidden">Chapter {i}: </span>
                    {c.formal}
                    <small aria-hidden="true">{c.title}</small>
                    {vis.includes(c.slug) && (
                      <span className="visually-hidden">, opened</span>
                    )}
                  </span>
                </Link>
              </span>
            ))}
          </nav>
          <Link
            href="/discover"
            className="mastdiscover"
            aria-current={path === "discover" ? "page" : undefined}
          >
            Discover
          </Link>
          <button
            className="menubtn"
            onClick={() => menu.current?.showModal()}
            aria-label="Open navigation"
          >
            <Menu aria-hidden="true" />
          </button>
        </header>
      )}
      <dialog ref={menu} className="menusheet" aria-label="Site navigation">
        <div className="sheethead">
          <Brand />
          <button className="close" onClick={close}>
            <X size={18} aria-hidden="true" /> Close
          </button>
        </div>
        <nav aria-label="Site">
          <Link href="/" onClick={close} aria-current={path === "" ? "page" : undefined}>
            Home
          </Link>
          <Link
            href="/discover"
            onClick={close}
            className="sheetdiscover"
            aria-current={path === "discover" ? "page" : undefined}
          >
            Discover elements
          </Link>
          <ol className="sheetchain">
            {chapters.map((c, i) => (
              <li key={c.slug} className={c.tone}>
                <Link
                  href={"/" + c.slug}
                  onClick={close}
                  aria-current={path === c.slug ? "page" : undefined}
                >
                  <span className={"atom " + c.tone + (vis.includes(c.slug) ? " seen" : "")} aria-hidden="true">
                    {i}
                  </span>
                  <span>
                    <b>{c.title}</b>
                    <small>{c.formal}</small>
                  </span>
                  {vis.includes(c.slug) && <Check size={15} aria-label="Opened" />}
                </Link>
              </li>
            ))}
          </ol>
          {projectLinks.map(([slug, label]) => (
            <Link key={slug} href={"/" + slug} onClick={close} aria-current={path === slug ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </dialog>
      <main
        id="main"
        tabIndex={-1}
        className={chapterIndex >= 0 ? "chaptermain" : path === "discover" ? "discovermain" : path === "" ? "startmain" : undefined}
      >
        {children}
      </main>
      <footer className="sitefoot">
        <Brand />
        <nav aria-label="More">
          <Link href="/discover" aria-current={path === "discover" ? "page" : undefined}>Discover</Link>
          {projectLinks.map(([slug, label]) => (
            <Link key={slug} href={"/" + slug} aria-current={path === slug ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="forteacher" aria-label="For the teacher" role="group">
          <span>For the teacher</span>
          {tools}
        </div>
        <p className="footmeta">An honors chemistry project on chemical bonding.</p>
      </footer>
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
