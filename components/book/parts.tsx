import { BookOpen, ExternalLink } from "lucide-react";
import { hasText, nonEmpty } from "@/lib/portfolio";

export function RunningLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">{children}</p>;
}

export function BookTitle({ id, title }: { id: string; title: string }) {
  return (
    <div className="mb-4">
      <h1
        id={id}
        tabIndex={-1}
        className="text-balance font-serif text-2xl font-bold leading-tight text-charcoal outline-none md:text-3xl"
      >
        {title}
      </h1>
      <span className="mt-3 block h-px w-[60px] bg-charcoal/40" aria-hidden="true" />
    </div>
  );
}

export function OrnamentDivider() {
  return (
    <div className="my-5 flex items-center gap-3" aria-hidden="true">
      <span className="h-px flex-1 bg-charcoal/20" />
      <span className="h-1.5 w-1.5 rotate-45 border border-charcoal/45" />
      <span className="h-px flex-1 bg-charcoal/20" />
    </div>
  );
}

export function AwardPills({ badges }: { badges?: string[] }) {
  const list = nonEmpty(badges);
  if (list.length === 0) return null;
  return (
    <ul className="mb-6 flex flex-wrap gap-2" aria-label="Awards">
      {list.map((badge) => (
        <li
          key={badge}
          className="flex items-center gap-1.5 rounded-full border border-gold px-3 py-1 font-mono text-[11px] uppercase leading-tight tracking-[0.12em] text-charcoal"
        >
          <BookOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
          {badge}
        </li>
      ))}
    </ul>
  );
}

export function Tags({ items, max, label = "Stack" }: { items: string[]; max?: number; label?: string }) {
  const list = nonEmpty(items).slice(0, max);
  if (list.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {list.map((item) => (
        <li
          key={item}
          className="rounded-sm border border-charcoal/25 bg-charcoal/[0.05] px-2 py-1 font-mono text-xs text-charcoal"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Prose({ text, dropCap = false, large = false }: { text: string; dropCap?: boolean; large?: boolean }) {
  if (!hasText(text)) return null;
  return (
    <p
      className={`text-pretty font-serif leading-relaxed text-charcoal ${large ? "text-lg md:text-xl" : "text-base"} ${
        dropCap ? "drop-cap" : ""
      }`}
    >
      {text}
    </p>
  );
}

export interface BookLink {
  label: string;
  href: string | undefined;
}

export function LinkButtons({ links }: { links: BookLink[] }) {
  const list = links.filter((l): l is { label: string; href: string } => hasText(l.href));
  if (list.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2 border-t border-charcoal/15 pt-3">
      {list.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-2 rounded border border-charcoal/30 px-4 font-mono text-xs uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-charcoal hover:text-parchment-light"
          >
            {link.label}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
