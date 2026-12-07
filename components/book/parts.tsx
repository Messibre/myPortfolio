import { hasText, nonEmpty, visibleStats, type Stat } from "@/lib/portfolio";

export function RunningLabel({ children, tag }: { children: React.ReactNode; tag?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">{children}</p>
      {hasText(tag) ? (
        <span className="rounded-sm border border-charcoal/30 px-2 py-0.5 font-mono text-xs text-charcoal">
          {tag}
        </span>
      ) : null}
    </div>
  );
}

export function BookTitle({ id, title, volume }: { id: string; title: string; volume?: string }) {
  return (
    <div className="mb-4">
      <h1
        id={id}
        tabIndex={-1}
        className="text-balance font-serif text-3xl font-bold leading-tight text-charcoal outline-none md:text-4xl"
      >
        {title}
      </h1>
      {volume ? <p className="mt-2 font-mono text-xs tracking-[0.2em] text-ink-muted">{volume}</p> : null}
    </div>
  );
}

export function Pitch({ children }: { children: string }) {
  if (!hasText(children)) return null;
  return <p className="mb-6 text-pretty font-serif text-lg italic leading-relaxed text-charcoal/90">{children}</p>;
}

export function MetaRows({ rows }: { rows: [string, string | number | undefined][] }) {
  const visible = rows.filter(([, value]) => hasText(value));
  if (visible.length === 0) return null;
  return (
    <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-y border-charcoal/15 py-3">
      {visible.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">{label}</dt>
          <dd className="font-serif text-base text-charcoal">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Tags({ items }: { items: string[] }) {
  const list = nonEmpty(items);
  if (list.length === 0) return null;
  return (
    <ul className="mb-8 flex flex-wrap gap-1.5" aria-label="Stack">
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

export function Stats({ stats }: { stats: Stat[] }) {
  const list = visibleStats(stats);
  if (list.length === 0) return null;
  return (
    <dl className="grid grid-cols-3 gap-4">
      {list.map((stat) => (
        <div key={`${stat.label}-${stat.value}`} className="flex flex-col-reverse gap-1">
          <dt className="font-mono text-xs uppercase leading-snug tracking-[0.12em] text-ink-muted">
            {stat.label}
            {stat.kind === "simulated" || stat.kind === "testnet" ? (
              <span className="ml-1 font-serif normal-case italic tracking-normal">({stat.kind})</span>
            ) : null}
          </dt>
          <dd className="font-serif text-2xl font-bold leading-none text-charcoal md:text-3xl">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Prose({ text, dropCap = false }: { text: string; dropCap?: boolean }) {
  if (!hasText(text)) return null;
  return (
    <p className={`font-serif text-base leading-relaxed text-charcoal md:text-[17px] ${dropCap ? "drop-cap" : ""}`}>
      {text}
    </p>
  );
}

export function SmallHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-2 mt-6 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">{children}</h2>
  );
}

export function NumberedList({ items }: { items: string[] }) {
  const list = nonEmpty(items);
  if (list.length === 0) return null;
  return (
    <ol className="flex flex-col gap-3">
      {list.map((item, i) => (
        <li key={item} className="flex gap-3">
          <span className="mt-1 w-5 shrink-0 font-mono text-xs text-ink-muted" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-serif text-base leading-relaxed text-charcoal">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export interface BookLink {
  label: string;
  href: string;
}

export function LinkButtons({ links }: { links: BookLink[] }) {
  const list = links.filter((l) => hasText(l.href));
  if (list.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2 border-t border-charcoal/15 pt-3">
      {list.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center rounded border border-charcoal/30 px-4 font-mono text-xs uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-charcoal hover:text-parchment-light"
          >
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
