import { ExternalLink, Linkedin, Mail, Send } from "lucide-react";
import { BookDialog } from "@/components/book/book-dialog";
import { BookPlate } from "@/components/book/plate-viewer";
import { BookTitle, FieldList, LinkButtons, Prose, RunningLabel } from "@/components/book/parts";
import { loadPlates } from "@/lib/plates";
import { bookHref, getLibraryPosition, hasText, SHELF_LABELS, type CommunityEntry } from "@/lib/portfolio";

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
          <RunningLabel>{SHELF_LABELS.community}</RunningLabel>
          <BookTitle id={titleId} title={entry.title} />
          <FieldList
            fields={[
              { label: "Role", value: entry.role },
              { label: "Organisation", value: entry.org !== entry.title ? entry.org : "" },
              { label: "Since", value: entry.since },
            ]}
          />
        </>
      }
      right={
        <>
          <RunningLabel>The Story</RunningLabel>
          <Prose text={entry.summary} />
          {plate ? (
            <div className="mt-4">
              <BookPlate plate={plate} compact />
            </div>
          ) : null}
        </>
      }
      rightFooter={
        <LinkButtons
          links={[
            { label: "Site", href: entry.links?.site, icon: ExternalLink },
            { label: "Telegram", href: entry.links?.telegram, icon: Send },
            { label: "LinkedIn", href: entry.links?.linkedin, icon: Linkedin },
            { label: "X", href: entry.links?.x, icon: ExternalLink },
            {
              label: "Email",
              href: hasText(entry.links?.email) ? `mailto:${entry.links.email}` : "",
              icon: Mail,
            },
          ]}
        />
      }
    />
  );
}
