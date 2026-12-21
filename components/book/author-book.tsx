import { BookDialog } from "@/components/book/book-dialog";
import { BookTitle, OrnamentDivider, Prose, Tags } from "@/components/book/parts";
import { ContactLinks } from "@/components/contact-links";
import { AUTHOR_BOOK, getLibraryPosition, hasText, nonEmpty, portfolio } from "@/lib/portfolio";

const TITLE_ID = "book-title-author";

export function AuthorBook() {
  const { site, author, education, experience, seo } = portfolio;
  const position = getLibraryPosition(AUTHOR_BOOK.href);
  const alias = seo.alternateNames?.find((n) => /messibre/i.test(n)) ?? "MessiBre";
  const summary = nonEmpty(author.summary ?? author.bio);
  const jobs = (experience ?? []).filter((job) => hasText(job.role)).slice(0, 3);
  const educationLine = [
    [education?.degree, education?.school].filter(hasText).join(", "),
    education?.current,
  ]
    .filter(hasText)
    .join(" \u00B7 ");

  return (
    <BookDialog
      titleId={TITLE_ID}
      spineHref={AUTHOR_BOOK.href}
      volumeLabel={position.volumeLabel}
      prev={position.prev}
      next={position.next}
      left={
        <>
          <BookTitle id={TITLE_ID} title={site.name} />
          {hasText(author.headline) ? (
            <p className="mb-2 text-pretty font-serif text-base italic leading-relaxed text-charcoal/90">
              {author.headline}
            </p>
          ) : null}
          <p className="mb-1 font-serif text-sm text-ink-muted">Also known as {alias}</p>
          {hasText(educationLine) ? (
            <p className="mb-3 font-serif text-sm leading-snug text-charcoal">{educationLine}</p>
          ) : null}
          <div className="md:max-lg:hidden">
            <Tags items={author.topSkills ?? []} max={8} />
          </div>

          {jobs.length > 0 ? (
            <>
              <OrnamentDivider />
              <h2 className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-muted">Experience</h2>
              <ol className="flex flex-col gap-2">
                {jobs.map((job) => (
                  <li key={`${job.org}-${job.period}`}>
                    <p className="font-serif text-[15px] font-bold leading-snug text-charcoal">{job.role}</p>
                    <p className="font-serif text-sm italic text-ink-muted">
                      {[job.org, job.period].filter(hasText).join(" \u00B7 ")}
                    </p>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
        </>
      }
      right={
        <>
          <div className="flex flex-col gap-3">
            {summary.slice(0, 2).map((paragraph, i) => (
              <div key={paragraph} className={i > 0 ? "md:max-lg:hidden" : undefined}>
                <Prose text={paragraph} dropCap={i === 0} />
              </div>
            ))}
          </div>
          {hasText(author.recognition) ? (
            <p className="mt-3 font-serif text-base italic leading-relaxed text-charcoal">{author.recognition}</p>
          ) : null}
        </>
      }
      rightFooter={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="-ml-3">
            <ContactLinks tone="paper" />
          </div>
          <a
            href="/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-[2px] bg-charcoal px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-parchment-light transition-colors hover:bg-charcoal/85"
          >
            Download CV
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>
      }
    />
  );
}
