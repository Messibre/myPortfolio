import Link from "next/link";
import { Award } from "lucide-react";
import { hasText } from "@/lib/portfolio";

export interface SpineProps {
  href: string;
  title: string;
  description: string;
  year?: string | number;
  index: number;
  award?: boolean;
  variant?: "parchment" | "leather";
}

/** Deterministic heights so the shelf looks hand-stacked without random hydration drift. */
const HEIGHTS = [264, 248, 278, 254, 270, 242, 260, 250, 274];

export function BookSpine({
  href,
  title,
  description,
  year,
  index,
  award = false,
  variant = "parchment",
}: SpineProps) {
  const height = variant === "leather" ? 284 : HEIGHTS[index % HEIGHTS.length];
  const isLeather = variant === "leather";
  const tooltipId = `spine-tip-${href.replace(/[^a-z0-9]+/gi, "-")}`;

  const body = isLeather
    ? "bg-[hsl(222_30%_13%)] border border-gold/40 text-gold"
    : award
      ? "bg-parchment border-2 border-gold text-charcoal shadow-[0_4px_18px_-4px_hsl(var(--gold)/0.45)]"
      : "bg-parchment border border-parchment-light/40 text-charcoal";

  return (
    <Link
      href={href}
      scroll={false}
      data-spine={href}
      aria-label={`Open ${title}: ${description}`}
      aria-describedby={hasText(description) ? tooltipId : undefined}
      style={{ "--spine-h": `${height}px` } as React.CSSProperties}
      className={`group relative block h-[calc(var(--spine-h)*0.72)] shrink-0 rounded-sm transition-transform duration-300 ease-out hover:-translate-y-3 focus-visible:-translate-y-3 md:h-[var(--spine-h)] ${
        isLeather ? "w-11 md:w-12" : "w-12 md:w-[58px]"
      }`}
    >
      {hasText(description) ? (
        <span
          id={tooltipId}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 hidden w-[220px] -translate-x-1/2 rounded border border-muted-foreground/30 bg-background px-3 py-2 text-left opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 md:[@media(hover:hover)]:block"
        >
          <span className="block font-serif text-sm font-bold text-parchment">{title}</span>
          <span className="line-clamp-2 block font-serif text-xs leading-relaxed text-parchment/80">
            {description}
          </span>
        </span>
      ) : null}
      <span
        className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-sm py-3 shadow-[4px_6px_16px_-2px_rgba(0,0,0,0.6)] transition-shadow duration-300 group-hover:shadow-[4px_8px_24px_-2px_rgba(0,0,0,0.7),0_0_20px_-6px_hsl(var(--cyan-glow)/0.35)] md:py-4 ${body}`}
      >
        <span
          className={`paper-grain pointer-events-none absolute inset-0 ${isLeather ? "opacity-[0.12]" : "opacity-[0.08]"}`}
          aria-hidden="true"
        />
        {isLeather ? (
          <span className="relative h-px w-6 bg-gold/50" aria-hidden="true" />
        ) : award ? (
          <span
            className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold"
            aria-hidden="true"
          >
            <Award className="h-3.5 w-3.5 text-charcoal" />
          </span>
        ) : (
          <span className="relative h-px w-6 bg-charcoal/30" aria-hidden="true" />
        )}

        <span
          className="relative flex flex-1 items-center justify-center py-2"
          style={{ writingMode: "vertical-rl" }}
        >
          <span className="font-serif text-xs font-bold tracking-wider md:text-[13px]">{title}</span>
        </span>

        {hasText(year) ? (
          <span
            className={`relative font-mono text-xs tracking-wider ${isLeather ? "text-gold/90" : "text-ink-muted"}`}
          >
            {year}
          </span>
        ) : (
          <span className={`relative h-px w-6 ${isLeather ? "bg-gold/50" : "bg-charcoal/30"}`} aria-hidden="true" />
        )}
      </span>
    </Link>
  );
}
