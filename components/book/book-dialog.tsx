"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { takePendingFlip, setPendingFlip, type FlipDirection } from "@/lib/flip-store";
import type { Neighbour } from "@/lib/portfolio";

interface BookDialogProps {
  titleId: string;
  spineHref: string;
  volumeLabel?: string;
  prev?: Neighbour;
  next?: Neighbour;
  left?: React.ReactNode;
  right?: React.ReactNode;
  rightFooter?: React.ReactNode;
  single?: React.ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input, select, textarea';

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

/* Keyed by book so each volume mounts fresh and plays its own grab animation. */
export function BookDialog(props: BookDialogProps) {
  return <BookDialogInner key={props.spineHref} {...props} />;
}

function BookDialogInner({
  titleId,
  spineHref,
  volumeLabel,
  prev,
  next,
  left,
  right,
  rightFooter,
  single,
}: BookDialogProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [entry] = useState<FlipDirection | "open">(() => takePendingFlip() ?? "open");
  const [closing, setClosing] = useState(false);
  const [shelving, setShelving] = useState<FlipDirection | null>(null);
  const leaving = useRef(false);
  const pendingHref = useRef<string | null>(null);

  const finishShelving = useCallback(() => {
    const href = pendingHref.current;
    if (!href) return;
    pendingHref.current = null;
    router.push(href, { scroll: false });
  }, [router]);

  const close = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    setClosing(true);
  }, []);

  const go = useCallback(
    (direction: FlipDirection) => {
      const target = direction === "next" ? next : prev;
      if (!target || leaving.current) return;
      leaving.current = true;
      setPendingFlip(direction);
      pendingHref.current = target.href;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishShelving();
        return;
      }
      router.prefetch(target.href);
      setShelving(direction);
      window.setTimeout(finishShelving, 450);
    },
    [next, prev, router, finishShelving],
  );

  /* Lock the shelf behind the book and move focus to the title. */
  useEffect(() => {
    const library = document.getElementById("library");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    library?.setAttribute("inert", "");
    document.getElementById(titleId)?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      library?.removeAttribute("inert");
      const spine = document.querySelector<HTMLElement>(`[data-spine="${spineHref}"]`);
      spine?.focus({ preventScroll: true });
    };
  }, [titleId, spineHref]);

  /* Keyboard: Escape closes, arrows turn pages, Tab stays inside the book. */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !isTypingTarget(e.target)) {
        e.preventDefault();
        go(e.key === "ArrowRight" ? "next" : "prev");
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => !el.hasAttribute("hidden") && el.offsetParent !== null,
        );
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || !dialogRef.current.contains(active))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, go]);

  const entryAnimation =
    entry === "next" ? "animate-grab-next" : entry === "prev" ? "animate-grab-prev" : "animate-book-open";
  const motionClass = closing
    ? "animate-book-close"
    : shelving === "next"
      ? "animate-shelve-next"
      : shelving === "prev"
        ? "animate-shelve-prev"
        : entryAnimation;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center md:p-6">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="deckle-edge" clipPathUnits="objectBoundingBox">
            <path d="M 0.003,0.006 C 0.02,0.003 0.05,0.008 0.08,0.004 C 0.12,0.001 0.16,0.007 0.20,0.003 C 0.25,0.000 0.30,0.006 0.35,0.003 C 0.40,0.001 0.45,0.005 0.50,0.002 C 0.55,0.000 0.60,0.006 0.65,0.003 C 0.70,0.001 0.75,0.005 0.80,0.002 C 0.85,0.000 0.90,0.007 0.95,0.004 C 0.97,0.002 0.99,0.005 0.997,0.006 C 0.999,0.03 0.995,0.06 0.998,0.10 C 1.000,0.15 0.996,0.20 0.999,0.25 C 1.001,0.30 0.997,0.35 0.999,0.40 C 1.001,0.45 0.996,0.50 0.999,0.55 C 1.001,0.60 0.997,0.65 0.999,0.70 C 1.001,0.75 0.996,0.80 0.998,0.85 C 1.000,0.90 0.997,0.95 0.998,0.994 C 0.97,0.997 0.95,0.993 0.92,0.996 C 0.88,0.999 0.84,0.994 0.80,0.997 C 0.75,1.000 0.70,0.994 0.65,0.997 C 0.60,0.999 0.55,0.995 0.50,0.998 C 0.45,1.000 0.40,0.994 0.35,0.997 C 0.30,0.999 0.25,0.995 0.20,0.997 C 0.15,1.000 0.10,0.994 0.05,0.997 C 0.03,0.999 0.01,0.995 0.003,0.994 C 0.001,0.95 0.005,0.90 0.002,0.85 C 0.000,0.80 0.004,0.75 0.001,0.70 C -0.001,0.65 0.003,0.60 0.001,0.55 C -0.001,0.50 0.004,0.45 0.001,0.40 C -0.001,0.35 0.003,0.30 0.001,0.25 C -0.001,0.20 0.004,0.15 0.002,0.10 C 0.000,0.06 0.004,0.03 0.003,0.006 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className={`absolute inset-0 bg-background/85 backdrop-blur-sm transition-opacity duration-200 ${
          closing ? "opacity-0" : entry === "open" ? "animate-fade-in" : ""
        }`}
        onClick={close}
        aria-hidden="true"
      />

      {/* The clip path also clips shadows, so the shadow lives on this wrapper. */}
      <div
        onAnimationEnd={(e) => {
          if (e.target !== e.currentTarget) return;
          if (closing) router.push("/", { scroll: false });
          else if (shelving) finishShelving();
        }}
        className={`relative h-full w-full md:h-[min(660px,calc(100vh-3rem))] md:max-w-[980px] ${motionClass}`}
        style={{ filter: "drop-shadow(0 25px 30px rgba(0,0,0,0.55))" }}
      >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-full w-full flex-col overflow-y-auto bg-parchment text-charcoal md:overflow-hidden"
        style={{
          clipPath: "url(#deckle-edge)",
          backgroundImage:
            "linear-gradient(135deg, hsl(39 45% 74%) 0%, hsl(39 40% 66%) 50%, hsl(39 38% 62%) 100%)",
        }}
      >
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />

        {/* Close */}
        <div className="sticky top-0 z-30 flex justify-end bg-parchment/90 px-4 py-3 md:absolute md:right-3 md:top-3 md:bg-transparent md:p-0">
          <button
            type="button"
            onClick={close}
            className="flex min-h-11 items-center gap-2 rounded border border-charcoal/20 bg-charcoal/[0.06] px-3 transition-colors hover:bg-charcoal/[0.12]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="font-serif text-sm italic">Return to shelf</span>
          </button>
        </div>

        {single ? (
          <div className="relative z-10 flex flex-none flex-col md:min-h-0 md:flex-1">
            <div className="page-scroll px-6 pb-8 pt-2 md:min-h-0 md:flex-1 md:overflow-y-auto md:px-16 md:pt-10">
              {single}
            </div>
          </div>
        ) : (
          <div className="relative z-10 flex flex-none flex-col md:min-h-0 md:flex-1 md:flex-row">
            {/* Binding fold */}
            <div
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 md:block"
              style={{
                background:
                  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.06) 20%, rgba(0,0,0,0.14) 40%, rgba(0,0,0,0.18) 50%, rgba(0,0,0,0.14) 60%, rgba(0,0,0,0.06) 80%, transparent 100%)",
              }}
              aria-hidden="true"
            />
            <div className="page-scroll px-6 pb-8 pt-2 md:min-h-0 md:flex-1 md:overflow-y-auto md:pb-8 md:pl-14 md:pr-10 md:pt-10">
              {left}
            </div>
            <div className="mx-6 h-px bg-charcoal/15 md:hidden" aria-hidden="true" />
            <div className="flex flex-col md:min-h-0 md:flex-1">
              <div className="page-scroll px-6 pb-8 pt-8 md:min-h-0 md:flex-1 md:overflow-y-auto md:pb-6 md:pl-10 md:pr-14 md:pt-14">
                {right}
              </div>
              {rightFooter ? (
                <div className="px-6 pb-4 md:pl-10 md:pr-14">{rightFooter}</div>
              ) : null}
            </div>
          </div>
        )}

        {/* Page-turn strips on the outer edges (desktop) */}
        {prev ? (
          <button
            type="button"
            onClick={() => go("prev")}
            tabIndex={-1}
            aria-hidden="true"
            className="group absolute inset-y-0 left-0 z-20 hidden w-8 cursor-w-resize md:block"
          >
            <span className="absolute inset-y-6 left-0 w-full bg-gradient-to-r from-charcoal/0 to-charcoal/0 transition-colors group-hover:from-charcoal/10" />
          </button>
        ) : null}
        {next ? (
          <button
            type="button"
            onClick={() => go("next")}
            tabIndex={-1}
            aria-hidden="true"
            className="group absolute inset-y-0 right-0 z-20 hidden w-8 cursor-e-resize md:block"
          >
            <span className="absolute inset-y-6 right-0 w-full bg-gradient-to-l from-charcoal/0 to-charcoal/0 transition-colors group-hover:from-charcoal/10" />
          </button>
        ) : null}

        {/* Page navigation */}
        <nav
          aria-label="Volumes"
          className="sticky bottom-0 z-20 mt-auto flex items-center justify-between gap-2 border-t border-charcoal/15 bg-parchment/95 px-4 py-1.5 md:relative md:bg-transparent md:px-12"
        >
          <button
            type="button"
            onClick={() => go("prev")}
            disabled={!prev}
            aria-label={prev ? `Previous volume: ${prev.title}` : "No previous volume"}
            className="flex min-h-11 min-w-0 items-center gap-2 rounded px-2 font-serif text-sm italic transition-colors hover:bg-charcoal/[0.08] disabled:invisible"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="min-w-0 max-w-[7.5rem] truncate sm:max-w-[12rem] md:max-w-none">{prev?.title ?? "Previous"}</span>
          </button>
          {volumeLabel ? (
            <span className="hidden whitespace-nowrap font-mono text-xs tracking-[0.2em] text-ink-muted sm:inline">{volumeLabel}</span>
          ) : null}
          <button
            type="button"
            onClick={() => go("next")}
            disabled={!next}
            aria-label={next ? `Next volume: ${next.title}` : "No next volume"}
            className="flex min-h-11 min-w-0 items-center gap-2 rounded px-2 font-serif text-sm italic transition-colors hover:bg-charcoal/[0.08] disabled:invisible"
          >
            <span className="min-w-0 max-w-[7.5rem] truncate sm:max-w-[12rem] md:max-w-none">{next?.title ?? "Next"}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      </div>
      </div>
    </div>
  );
}
