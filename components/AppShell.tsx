"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Atom, BookOpen, Flame, Heart, UserRound } from "lucide-react";
import { useStored, type SavedMatch } from "@/lib/store";

const tabs = [
  { href: "/", label: "Swipe", Icon: Flame },
  { href: "/matches/", label: "Matches", Icon: Heart },
  { href: "/elements/", label: "Profiles", Icon: UserRound },
  { href: "/learn/", label: "Learn", Icon: BookOpen },
];

export function Logo() {
  return <Atom size={42} strokeWidth={1.35} aria-hidden="true" className="logo" />;
}

function Tabs({ where }: { where: "top" | "bottom" }) {
  const path = usePathname() ?? "/";
  const [matches] = useStored<SavedMatch[]>("matches", []);
  return (
    <nav className={where === "top" ? "tabs" : "tabbar"} aria-label="Main">
      {tabs.map(({ href, label, Icon }) => {
        const on = href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, ""));
        return (
          <Link key={href} href={href} aria-current={on ? "page" : undefined}>
            <span className="ticon">
              <Icon size={22} aria-hidden="true" />
              {href === "/matches/" && matches.length > 0 && <span className="badge">{matches.length}</span>}
            </span>
            <span className="tlabel">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app">
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Chemistry Match home">
          <Logo />
          <span>Chemistry Match</span>
        </Link>
        <Tabs where="top" />
      </header>
      <main id="main">{children}</main>
      <Tabs where="bottom" />
    </div>
  );
}
