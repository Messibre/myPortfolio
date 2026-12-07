import Link from "next/link";
import { BookDialog } from "@/components/book/book-dialog";
import { BookTabs, type BookTab } from "@/components/book/book-tabs";
import { BookTitle, Prose, RunningLabel, SmallHeading } from "@/components/book/parts";
import { ContactLinks } from "@/components/contact-links";
import { getReferencePosition, hasText, nonEmpty, portfolio, toRoman } from "@/lib/portfolio";

const TITLE_ID = "book-title-author";

export function AuthorBook() {
  const { site, author, education, experience, skills, achievements, seo } = portfolio;
  const position = getReferencePosition("/author");
  const alias = seo.alternateNames?.find((n) => /messibre/i.test(n)) ?? "MessiBre";
  const bio = nonEmpty(author.bio);
  const beyond = nonEmpty(author.beyondCode);
  const women = nonEmpty(author.empoweringWomen ?? []);
  const writings = (author.writings ?? []).filter((w) => hasText(w.title) && hasText(w.href));
  const skillGroups = Object.entries(skills ?? {}).filter(([, list]) => nonEmpty(list).length > 0);
  const awards = (achievements?.items ?? []).filter((a) => hasText(a.event) || hasText(a.project));

  const tabs: BookTab[] = [];
  if (bio.length > 0) {
    tabs.push({
      id: "story",
      label: "Story",
      content: (
        <div className="flex flex-col gap-4">
          {bio.map((paragraph, i) => (
            <Prose key={paragraph} text={paragraph} dropCap={i === 0} />
          ))}
        </div>
      ),
    });
  }
  if (beyond.length > 0 || women.length > 0 || writings.length > 0) {
    tabs.push({
      id: "beyond",
      label: "Beyond",
      content: (
        <div className="flex flex-col gap-6">
          {women.length > 0 ? (
            <section>
              <SmallHeading>Empowering women</SmallHeading>
              <div className="flex flex-col gap-3">
                {women.map((paragraph) => (
                  <p key={paragraph} className="font-serif text-sm leading-relaxed text-charcoal">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ) : null}
          {beyond.length > 0 || writings.length > 0 ? (
            <section>
              <SmallHeading>Writings</SmallHeading>
              {beyond.map((line) => (
                <p key={line} className="mb-3 font-serif text-sm leading-relaxed text-charcoal">
                  {line}
                </p>
              ))}
              <ul className="flex flex-col divide-y divide-charcoal/15">
                {writings.map((post) => (
                  <li key={post.href} className="py-3 first:pt-0">
                    <a
                      href={post.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-serif text-base font-bold text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:decoration-charcoal"
                    >
                      {post.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {hasText(post.note) ? (
                      <p className="mt-1 font-serif text-sm italic leading-relaxed text-ink-muted">{post.note}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ),
    });
  }
  if ((experience ?? []).length > 0) {
    tabs.push({
      id: "experience",
      label: "Experience",
      content: (
        <ol className="flex flex-col divide-y divide-charcoal/15">
          {experience.map((job) => (
            <li key={`${job.org}-${job.period}`} className="py-3 first:pt-0">
              <h3 className="font-serif text-base font-bold text-charcoal">{job.org}</h3>
              <p className="font-serif text-sm text-charcoal">{job.role}</p>
              <p className="font-mono text-xs tracking-[0.15em] text-ink-muted">
                {[job.period, job.place].filter(hasText).join(" \u00B7 ")}
              </p>
            </li>
          ))}
        </ol>
      ),
    });
  }
  if (skillGroups.length > 0) {
    tabs.push({
      id: "skills",
      label: "Skills",
      content: (
        <div className="flex flex-col gap-5">
          {skillGroups.map(([group, list]) => (
            <div key={group}>
              <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">{group}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {nonEmpty(list).map((skill) => (
                  <li
                    key={skill}
                    className="rounded-sm border border-charcoal/25 bg-charcoal/[0.05] px-2 py-1 font-mono text-xs text-charcoal"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ),
    });
  }
  if (awards.length > 0) {
    tabs.push({
      id: "awards",
      label: "Awards",
      content: (
        <ul className="flex flex-col divide-y divide-charcoal/15">
          {awards.map((a) => (
            <li key={`${a.event}-${a.project}`} className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
              <div>
                <h3 className="font-serif text-sm font-bold text-charcoal">{a.event}</h3>
                <p className="font-serif text-sm italic text-charcoal/90">
                  {[a.project, a.result].filter(hasText).join(" \u2014 ")}
                </p>
              </div>
              {hasText(a.year) ? <span className="font-mono text-xs text-ink-muted">{a.year}</span> : null}
            </li>
          ))}
        </ul>
      ),
    });
  }

  return (
    <BookDialog
      titleId={TITLE_ID}
      spineHref="/author"
      volumeLabel={`Vol. ${toRoman(position.index + 1)} / ${toRoman(position.total)}`}
      prev={position.prev}
      next={position.next}
      left={
        <>
          <RunningLabel>Reference</RunningLabel>
          <BookTitle id={TITLE_ID} title={site.name} />
          {hasText(author.headline) ? (
            <p className="mb-2 text-pretty font-serif text-base italic leading-relaxed text-charcoal/90">
              {author.headline}
            </p>
          ) : null}
          <p className="mb-4 font-serif text-sm text-ink-muted">Also known as {alias}</p>

          {hasText(education?.school) ? (
            <div className="mb-6 border-y border-charcoal/15 py-3">
              <h2 className="mb-1 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">Education</h2>
              <p className="font-serif text-sm font-bold text-charcoal">{education.school}</p>
              <p className="font-serif text-sm text-charcoal">
                {[education.degree, education.years, education.current].filter(hasText).join(" \u00B7 ")}
              </p>
            </div>
          ) : null}

          <div className="-ml-3 mb-4">
            <ContactLinks tone="paper" />
          </div>
          <Link
            href="/cv"
            className="inline-flex min-h-11 items-center rounded bg-charcoal px-5 font-mono text-xs uppercase tracking-[0.2em] text-parchment-light transition-colors hover:bg-charcoal/85"
          >
            Download CV
          </Link>
        </>
      }
      right={<BookTabs tabs={tabs} />}
    />
  );
}
