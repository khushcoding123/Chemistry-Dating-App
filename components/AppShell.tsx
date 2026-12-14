"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, MessageCircleHeart, Users, Lightbulb } from "lucide-react";
import { useStored, type SavedMatch } from "@/lib/store";

const tabs = [
  { href: "/", label: "Swipe", Icon: Heart },
  { href: "/matches/", label: "Matches", Icon: MessageCircleHeart },
  { href: "/elements/", label: "Profiles", Icon: Users },
  { href: "/learn/", label: "Learn", Icon: Lightbulb },
];

export function Logo() {
  return (
    <svg viewBox="0 0 40 28" width="40" height="28" aria-hidden="true" className="logo">
      <circle cx="14" cy="14" r="11" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="26" cy="14" r="11" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="20" cy="9.5" r="2.6" fill="currentColor" />
      <circle cx="20" cy="18.5" r="2.6" fill="currentColor" />
    </svg>
  );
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
