import { BookDialog } from "@/components/book/book-dialog";
import { BookPlate } from "@/components/book/plate-viewer";
import { BookTitle, LinkButtons, Prose } from "@/components/book/parts";
import { loadPlates } from "@/lib/plates";
import { bookHref, getLibraryPosition, hasText, type CommunityEntry } from "@/lib/portfolio";

export function CommunityBook({ entry }: { entry: CommunityEntry }) {
  const href = bookHref("community", entry.slug);
  const position = getLibraryPosition(href);
  const titleId = `book-title-${entry.slug}`;
  const [plate] = loadPlates(entry.plates);

  return (
    <BookDialog
      titleId={titleId}
      spineHref={href}
      volumeLabel={position.volumeLabel}
      prev={position.prev}
      next={position.next}
      left={
        <>
          <BookTitle id={titleId} title={entry.title} />
          {hasText(entry.role) ? (
            <p className="font-serif text-base italic text-charcoal/90">{entry.role}</p>
          ) : null}
        </>
      }
      right={
        <>
          {plate ? <BookPlate plate={plate} /> : null}
          <Prose text={entry.summary} large={!plate} />
        </>
      }
      rightFooter={
        <LinkButtons
          links={[
            { label: "Site", href: entry.links?.site },
            { label: "Telegram", href: entry.links?.telegram },
            { label: "LinkedIn", href: entry.links?.linkedin },
            { label: "X", href: entry.links?.x },
            { label: "Email", href: hasText(entry.links?.email) ? `mailto:${entry.links.email}` : "" },
          ]}
        />
      }
    />
  );
}
