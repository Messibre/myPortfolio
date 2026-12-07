import { BookDialog } from "@/components/book/book-dialog";
import { BookTabs, type BookTab } from "@/components/book/book-tabs";
import { PlateViewer } from "@/components/book/plate-viewer";
import {
  BookTitle,
  LinkButtons,
  MetaRows,
  NumberedList,
  Prose,
  RunningLabel,
  Stats,
} from "@/components/book/parts";
import { loadPlates } from "@/lib/plates";
import {
  SHELF_LABELS,
  bookHref,
  getShelfPosition,
  hasText,
  nonEmpty,
  toRoman,
  type CommunityEntry,
} from "@/lib/portfolio";

export function CommunityBook({ entry }: { entry: CommunityEntry }) {
  const position = getShelfPosition("community", entry.slug);
  const volume = `Vol. ${toRoman(position.index + 1)} / ${toRoman(position.total)}`;
  const titleId = `book-title-${entry.slug}`;
  const plates = loadPlates(entry.plates);

  const tabs: BookTab[] = [];
  if (hasText(entry.summary)) {
    tabs.push({ id: "story", label: "Story", content: <Prose text={entry.summary} dropCap /> });
  }
  if (nonEmpty(entry.highlights).length > 0) {
    tabs.push({ id: "highlights", label: "Highlights", content: <NumberedList items={entry.highlights} /> });
  }
  if (plates.length > 0) {
    tabs.push({ id: "plates", label: "Plates", content: <PlateViewer plates={plates} /> });
  }

  return (
    <BookDialog
      titleId={titleId}
      spineHref={bookHref("community", entry.slug)}
      volumeLabel={volume}
      prev={position.prev}
      next={position.next}
      left={
        <>
          <RunningLabel>{SHELF_LABELS.community}</RunningLabel>
          <BookTitle id={titleId} title={entry.title} volume={volume} />
          <MetaRows
            rows={[
              ["Org", entry.org],
              ["Role", entry.role],
              ["Since", entry.since],
            ]}
          />
          <Stats stats={entry.stats} />
          {hasText(entry.mission) ? (
            <blockquote className="mt-6 border-t border-charcoal/15 pt-4">
              <p className="text-pretty font-serif text-base italic leading-relaxed text-charcoal/90">
                {entry.mission}
              </p>
            </blockquote>
          ) : null}
        </>
      }
      right={<BookTabs tabs={tabs} />}
      rightFooter={
        <LinkButtons
          links={[
            { label: "Site", href: entry.links?.site },
            { label: "Telegram", href: entry.links?.telegram },
            { label: "LinkedIn", href: entry.links?.linkedin ?? "" },
            { label: "X", href: entry.links?.x ?? "" },
            { label: "Email", href: entry.links?.email ? `mailto:${entry.links.email}` : "" },
          ]}
        />
      }
    />
  );
}
