"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { RotateCcw, Pause, Play } from "lucide-react";
import type { Model } from "@/data/models";
import type { Handle, Style } from "@/lib/scene3d";

function webglOK() {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

/**
 * Reusable 3D viewer. three.js is loaded on demand, the scene mounts only near the
 * viewport and is disposed when scrolled far away, rendering sleeps when idle,
 * and there is always a static fallback (no WebGL, print, or before load).
 */
export function Viewer3D({
  model,
  shell,
  counts,
  label,
  fallback,
  styles = false,
  className = "",
  print = false,
  pickHint,
  defer = false,
}: {
  /** Wait for the first user interaction (or a few idle seconds) before loading WebGL, to keep it off the page-load critical path. */
  defer?: boolean;
  model?: Model;
  shell?: string;
  counts?: number[];
  label: string;
  fallback?: React.ReactNode;
  styles?: boolean;
  className?: string;
  print?: boolean;
  pickHint?: string;
}) {
  const host = useRef<HTMLDivElement>(null),
    wrap = useRef<HTMLElement>(null),
    handle = useRef<Handle | null>(null);
  const reduced = !!useReducedMotion();
  const [state, setState] = useState<"idle" | "ready" | "nogl">("idle");
  const [style, setStyle] = useState<Style>("ball");
  const [motionOn, setMotionOn] = useState(!reduced);
  const [picked, setPicked] = useState<string | null>(null);
  const id = model?.id ?? "shell-" + shell + (counts ?? []).join("");

  useEffect(() => {
    if (print || !wrap.current) return;
    if (!webglOK()) {
      setState("nogl");
      return;
    }
    let alive = true,
      loading = false;
    const mount = async () => {
      if (handle.current || loading || !host.current) return;
      loading = true;
      try {
        const { mountModel } = await import("@/lib/scene3d");
        if (!alive || !host.current) return;
        handle.current = mountModel(host.current, model ?? { shell: shell!, counts }, {
          reduced,
          onPick: setPicked,
        });
        setState("ready");
      } catch {
        setState("nogl");
      }
      loading = false;
    };
    let ready = !defer,
      inView = false;
    const go = () => {
      if (ready) return;
      ready = true;
      if (inView) void mount();
    };
    const evts = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;
    if (defer) evts.forEach((ev) => window.addEventListener(ev, go, { once: true, passive: true }));
    const timer = defer ? window.setTimeout(go, 5000) : 0;
    const near = new IntersectionObserver(
      ([en]) => {
        inView = en.isIntersecting;
        if (en.isIntersecting) {
          if (ready) void mount();
        }
        else if (handle.current) {
          handle.current.dispose();
          handle.current = null;
          setState("idle");
          setPicked(null);
        }
      },
      { rootMargin: "600px 0px" },
    );
    const seen = new IntersectionObserver(([en]) => handle.current?.setVisible(en.isIntersecting));
    near.observe(wrap.current);
    seen.observe(wrap.current);
    return () => {
      alive = false;
      clearTimeout(timer);
      evts.forEach((ev) => window.removeEventListener(ev, go));
      near.disconnect();
      seen.disconnect();
      handle.current?.dispose();
      handle.current = null;
    };
    // Re-mount when the model changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, print, reduced, defer]);

  const ctl = (fn: (h: Handle) => void) => () => handle.current && fn(handle.current);
  return (
    <figure ref={wrap} className={"viewer3d " + className + " is-" + state} aria-label={label}>
      <div
        className="v3stage"
        tabIndex={state === "ready" && !print ? 0 : undefined}
        role={state === "ready" && !print ? "application" : undefined}
        aria-label={state === "ready" && !print ? label + ". Arrow keys rotate, plus and minus zoom." : undefined}
        onKeyDown={(e) => {
          const h = handle.current;
          if (!h) return;
          const k = e.key;
          if (k === "ArrowLeft") h.rotate(-0.25);
          else if (k === "ArrowRight") h.rotate(0.25);
          else if (k === "+" || k === "=") h.zoom(0.85);
          else if (k === "-" || k === "_") h.zoom(1.18);
          else if (k === "0") h.reset();
          else return;
          e.preventDefault();
        }}
      >
        <div ref={host} className="v3canvas" />
        {state !== "ready" && (
          <div className="v3fallback">
            {fallback}
            {state === "nogl" && <p className="v3msg">3D isn’t available in this browser, so here is the flat diagram.</p>}
          </div>
        )}
      </div>
      {!print && state === "ready" && (
        <div className="v3controls" role="group" aria-label={"Controls for the " + label}>
          <span className="v3hint" aria-hidden="true">Drag to turn · scroll to zoom</span>
          <button onClick={ctl((h) => h.reset())} aria-label="Reset view"><RotateCcw size={16} /></button>
          {!reduced && (
            <button
              aria-pressed={!motionOn}
              aria-label={motionOn ? "Pause motion" : "Resume motion"}
              onClick={() => {
                handle.current?.setMotion(!motionOn);
                setMotionOn(!motionOn);
              }}
            >
              {motionOn ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
          {styles && (
            <span className="v3styles" role="group" aria-label="Model style">
              {(
                [
                  ["ball", "Ball & stick"],
                  ["space", "Space-filling"],
                ] as const
              ).map(([s, t]) => (
                <button
                  key={s}
                  aria-pressed={style === s}
                  onClick={() => {
                    setStyle(s);
                    handle.current?.setStyle(s);
                  }}
                >
                  {t}
                </button>
              ))}
            </span>
          )}
        </div>
      )}
      <figcaption>
        {pickHint && state === "ready" && (
          <span className="v3pick" aria-live="polite">
            {picked ?? pickHint}
          </span>
        )}
        {model?.note ??
          "Simplified shell model: rings show energy levels and dots show electrons, highlighted in the outer (valence) shell. Real electrons don’t travel on these tracks."}
      </figcaption>
    </figure>
  );
}
