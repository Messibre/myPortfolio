import Link from "next/link";
import { hasText, portfolio } from "@/lib/portfolio";
import { SiteTitle } from "@/components/library/site-title";

export function SiteHeader() {
  const { site, achievements, contact } = portfolio;

  return (
    <header className="relative w-full">
      <nav aria-label="Site" className="flex justify-end gap-1 px-4 pt-4 md:px-8 md:pt-6">
        <Link
          href="/cv"
          className="rounded px-3 py-2.5 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-parchment"
        >
          CV
        </Link>
        {hasText(contact.blog?.url) ? (
          <a
            href={contact.blog.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded px-3 py-2.5 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-parchment"
          >
            {contact.blog.label || "Journal"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </nav>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 pb-10 pt-4 text-center md:pb-12">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.45em] text-muted-foreground">
          The collected works of
        </p>
        <SiteTitle
          name={site.name}
          className="mb-4 text-balance font-serif text-4xl font-bold tracking-tight text-parchment md:text-5xl lg:text-6xl"
        />
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-8 bg-parchment/25" aria-hidden="true" />
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-foreground/80">
            {site.tagline}
          </p>
          <span className="h-px w-8 bg-parchment/25" aria-hidden="true" />
        </div>
        {hasText(achievements?.headline) ? (
          <p className="mt-4 text-pretty font-serif text-base italic leading-relaxed text-gold">
            {achievements.headline}
          </p>
        ) : null}
      </div>
    </header>
  );
}
