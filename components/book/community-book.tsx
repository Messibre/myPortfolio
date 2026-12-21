import { Globe, Linkedin, Mail, Send } from "lucide-react";
import { BookDialog } from "@/components/book/book-dialog";
import { BookPlate } from "@/components/book/plate-viewer";
import { BookTitle, LinkButtons, Prose, RoleLine } from "@/components/book/parts";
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
          <RoleLine
            parts={[
              entry.role,
              entry.org !== entry.title ? entry.org : "",
              hasText(entry.since) ? `Since ${entry.since}` : "",
            ]}
          />
        </>
      }
      leftFooter={
        <LinkButtons
          links={[
            { label: "Site", href: entry.links?.site, icon: Globe },
            { label: "Telegram", href: entry.links?.telegram, icon: Send },
            { label: "LinkedIn", href: entry.links?.linkedin, icon: Linkedin },
            { label: "X", href: entry.links?.x },
            {
              label: "Email",
              href: hasText(entry.links?.email) ? `mailto:${entry.links.email}` : "",
              icon: Mail,
            },
          ]}
        />
      }
      right={
        <>
          {plate ? <BookPlate plate={plate} fill /> : null}
          <div className={plate ? "mt-5" : ""}>
            <Prose text={entry.summary} />
          </div>
        </>
      }
    />
  );
}
