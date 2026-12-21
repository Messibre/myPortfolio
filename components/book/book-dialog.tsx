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
  leftFooter?: React.ReactNode;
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
  leftFooter,
  right,
  rightFooter,
  single,
}: BookDialogProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [entry] = useState<FlipDirection | "open">(() => takePendingFlip() ?? "open");
  const [closing, setClosing] = useState(false);
  const [shelving, setShelving] = useState<FlipDirection | null>(null);
  const [landed, setLanded] = useState(entry === "open");
  const leaving = useRef(false);

  useEffect(() => {
    if (landed) return;
    const timer = window.setTimeout(() => setLanded(true), 600);
    return () => window.clearTimeout(timer);
  }, [landed]);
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
      window.setTimeout(finishShelving, 380);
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

  /* Two-page spread turns its leaves at the spine; the stacked mobile page swings as one sheet. */
  const spread = !single;
  const arriving = landed ? null : entry === "open" ? null : entry;
  const PAGE_IN = {
    next: spread ? "max-md:animate-page-in-next" : "animate-page-in-next",
    prev: spread ? "max-md:animate-page-in-prev" : "animate-page-in-prev",
  } as const;
  const PAGE_AWAY = {
    next: spread ? "max-md:animate-page-away-next" : "animate-page-away-next",
    prev: spread ? "max-md:animate-page-away-prev" : "animate-page-away-prev",
  } as const;
  const entryAnimation = entry === "open" ? "animate-book-open" : PAGE_IN[entry];
  const motionClass = closing ? "animate-book-close" : shelving ? PAGE_AWAY[shelving] : entryAnimation;
  const leftLeaf =
    shelving === "prev" ? "md:animate-leaf-lift-left" : arriving === "next" ? "md:animate-leaf-land-left" : "";
  const rightLeaf =
    shelving === "next" ? "md:animate-leaf-lift-right" : arriving === "prev" ? "md:animate-leaf-land-right" : "";
  const leafPaper = leftLeaf || rightLeaf ? "leaf-paper" : "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center md:p-6">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="deckle-edge" clipPathUnits="objectBoundingBox">
            <path d="M 0.006,0.012 C 0.020,0.006 0.050,0.016 0.080,0.008 C 0.120,0.002 0.160,0.014 0.200,0.006 C 0.250,0.000 0.300,0.012 0.350,0.006 C 0.400,0.002 0.450,0.010 0.500,0.004 C 0.550,0.000 0.600,0.012 0.650,0.006 C 0.700,0.002 0.750,0.010 0.800,0.004 C 0.850,0.000 0.900,0.014 0.950,0.008 C 0.970,0.004 0.980,0.010 0.994,0.012 C 0.998,0.030 0.990,0.060 0.996,0.100 C 1.000,0.150 0.992,0.200 0.998,0.250 C 1.002,0.300 0.994,0.350 0.998,0.400 C 1.002,0.450 0.992,0.500 0.998,0.550 C 1.002,0.600 0.994,0.650 0.998,0.700 C 1.002,0.750 0.992,0.800 0.996,0.850 C 1.000,0.900 0.994,0.950 0.996,0.988 C 0.970,0.994 0.950,0.986 0.920,0.992 C 0.880,0.998 0.840,0.988 0.800,0.994 C 0.750,1.000 0.700,0.988 0.650,0.994 C 0.600,0.998 0.550,0.990 0.500,0.996 C 0.450,1.000 0.400,0.988 0.350,0.994 C 0.300,0.998 0.250,0.990 0.200,0.994 C 0.150,1.000 0.100,0.988 0.050,0.994 C 0.030,0.998 0.020,0.990 0.006,0.988 C 0.002,0.950 0.010,0.900 0.004,0.850 C 0.000,0.800 0.008,0.750 0.002,0.700 C -0.002,0.650 0.006,0.600 0.002,0.550 C -0.002,0.500 0.008,0.450 0.002,0.400 C -0.002,0.350 0.006,0.300 0.002,0.250 C -0.002,0.200 0.008,0.150 0.004,0.100 C 0.000,0.060 0.008,0.030 0.006,0.012 Z" />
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

      {/* Blank sheet revealed under a page swinging away on small screens. */}
      {shelving || arriving ? (
        <div
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{ backgroundImage: "linear-gradient(135deg, hsl(38 40% 62%) 0%, hsl(36 36% 54%) 100%)" }}
          aria-hidden="true"
        />
      ) : null}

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
      {/* Two offset copies of the page shape read as a stack of pages at the edge. */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ clipPath: "url(#deckle-edge)", background: "hsl(37 32% 52%)", transform: "translate(6px, 6px)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ clipPath: "url(#deckle-edge)", background: "hsl(38 36% 58%)", transform: "translate(3px, 3px)" }}
        aria-hidden="true"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-full w-full flex-col overflow-y-auto bg-parchment text-charcoal md:overflow-hidden"
        style={{
          clipPath: "url(#deckle-edge)",
          backgroundImage:
            "linear-gradient(135deg, hsl(39 46% 72%) 0%, hsl(38 42% 64%) 55%, hsl(36 40% 58%) 100%)",
        }}
      >
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.055]" aria-hidden="true" />
        {!single ? (
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 right-0 hidden bg-[rgba(60,35,10,0.05)] md:block"
            aria-hidden="true"
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_90px_rgba(110,70,20,0.28)]"
          aria-hidden="true"
        />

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
          <div className="relative z-10 flex flex-none flex-col md:min-h-0 md:flex-1 md:flex-row md:[perspective:2200px]">
            {/* Center crease: fold shadow, a crisp ink line and a thin highlight */}
            <div
              className="pointer-events-none absolute inset-y-0 hidden w-[66px] md:block"
              style={{
                left: "calc(50% - 36px)",
                background:
                  "linear-gradient(to right, transparent 0px, rgba(0,0,0,0.18) 36px, rgba(50,30,10,0.5) 36px, rgba(50,30,10,0.5) 37px, rgba(255,240,200,0.35) 37px, rgba(255,240,200,0.35) 38px, rgba(0,0,0,0.22) 38px, transparent 66px)",
              }}
              aria-hidden="true"
            />
            <div
              className={`page-scroll flex flex-col px-6 pb-6 pt-2 md:min-h-0 md:w-1/2 md:flex-none md:origin-right md:overflow-y-auto md:pb-4 md:pl-14 md:pr-12 md:pt-12 ${leftLeaf} ${leftLeaf ? leafPaper : ""}`}
            >
              {left}
              {leftFooter ? <div className="mt-auto hidden pt-6 md:block">{leftFooter}</div> : null}
            </div>
            <div className="mx-6 h-px bg-charcoal/15 md:hidden" aria-hidden="true" />
            <div
              className={`flex flex-col md:min-h-0 md:w-1/2 md:flex-none md:origin-left ${rightLeaf} ${rightLeaf ? leafPaper : ""}`}
            >
              <div className="page-scroll flex flex-col px-6 pb-6 pt-6 md:min-h-0 md:flex-1 md:overflow-y-auto md:pb-4 md:pl-12 md:pr-14 md:pt-16">
                {right}
              </div>
              {leftFooter ? <div className="px-6 pb-6 md:hidden">{leftFooter}</div> : null}
              {rightFooter ? (
                <div className="px-6 pb-4 md:pl-12 md:pr-14">{rightFooter}</div>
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
          className="relative z-20 mt-auto flex items-center justify-between gap-2 px-4 pb-3 md:px-12 md:pb-4"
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
