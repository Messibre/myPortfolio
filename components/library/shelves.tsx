import { BookSpine } from "@/components/library/book-spine";
import { FadeIn } from "@/components/library/fade-in";
import {
  AUTHOR_BOOK,
  METHOD_BOOK,
  SHELF_LABELS,
  bookHref,
  getShelf,
  hasTopAward,
  portfolio,
  type ShelfId,
} from "@/lib/portfolio";

function Shelf({
  id,
  children,
  fade = true,
}: {
  id: ShelfId;
  children: React.ReactNode;
  fade?: boolean;
}) {
  const content = (
    <section aria-labelledby={`shelf-${id}`} className="w-full">
      <h2
        id={`shelf-${id}`}
        className="mb-5 text-center font-mono text-xs uppercase tracking-[0.4em] text-gold"
      >
        {SHELF_LABELS[id]}
      </h2>
      <ul className="flex flex-wrap items-end justify-center gap-x-2.5 gap-y-6 px-2 md:gap-x-4">
        {children}
      </ul>
      <div aria-hidden="true">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-foreground/25 to-transparent" />
        <div className="h-6 w-full bg-gradient-to-b from-foreground/[0.03] to-transparent" />
      </div>
    </section>
  );
  return fade ? <FadeIn>{content}</FadeIn> : content;
}

export function Shelves() {
  const works = getShelf("works");
  const web3 = getShelf("web3");
  const community = getShelf("community");
  const { author, method } = portfolio;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 md:gap-10">
      <Shelf id="works" fade={false}>
        <li className="flex items-end gap-2 border-r border-foreground/10 pr-3 md:gap-2.5 md:pr-5">
          <BookSpine
            href={AUTHOR_BOOK.href}
            title={AUTHOR_BOOK.title}
            description={author.headline}
            index={0}
            variant="leather"
          />
        </li>
        {works.map((project, i) => (
          <li key={project.slug}>
            <BookSpine
              href={bookHref("works", project.slug)}
              title={project.title}
              description={project.pitch}
              year={project.year}
              index={i}
              award={hasTopAward(project.stats)}
            />
          </li>
        ))}
      </Shelf>

      {web3.length > 0 ? (
        <Shelf id="web3">
          {web3.map((project, i) => (
            <li key={project.slug}>
              <BookSpine
                href={bookHref("web3", project.slug)}
                title={project.title}
                description={project.pitch}
                year={project.year}
                index={i + 3}
                award={hasTopAward(project.stats)}
              />
            </li>
          ))}
          <li className="border-l border-foreground/10 pl-3 md:pl-5">
            <BookSpine
              href={METHOD_BOOK.href}
              title={METHOD_BOOK.title}
              description={method.title}
              index={1}
              variant="leather"
            />
          </li>
        </Shelf>
      ) : null}

      {community.length > 0 ? (
        <Shelf id="community">
          {community.map((entry, i) => (
            <li key={entry.slug}>
              <BookSpine
                href={bookHref("community", entry.slug)}
                title={entry.title}
                description={entry.summary}
                year={entry.since}
                index={i + 5}
              />
            </li>
          ))}
        </Shelf>
      ) : null}
    </div>
  );
}
