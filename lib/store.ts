"use client";
import { useEffect, useState } from "react";
import { read, save } from "./storage";

export type SavedMatch = { a: string; b: string; at: number };

const EVT = "cm-store";

/** A value kept in localStorage and shared by every component that uses the same key. */
export function useStored<T>(key: string, fallback: T) {
  const [v, setV] = useState<T>(fallback);
  useEffect(() => {
    setV(read(key, fallback));
    const on = (ev: Event) => {
      if ((ev as CustomEvent).detail === key) setV(read(key, fallback));
    };
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = (next: T) => {
    save(key, next);
    setV(next);
    window.dispatchEvent(new CustomEvent(EVT, { detail: key }));
  };
  return [v, set] as const;
}

export function addMatch(list: SavedMatch[], a: string, b: string) {
  const k = [a, b].sort().join("+");
  return [{ a, b, at: Date.now() }, ...list.filter((m) => [m.a, m.b].sort().join("+") !== k)];
}
