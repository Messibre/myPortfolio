import { BookDialog } from "@/components/book/book-dialog";
import { PlateViewer } from "@/components/book/plate-viewer";
import {
  BookTitle,
  LinkButtons,
  MetaRows,
  NumberedList,
  Prose,
  RunningLabel,
  SmallHeading,
  Stats,
} from "@/components/book/parts";
import { loadPlates } from "@/lib/plates";
import {
  SHELF_LABELS,
  bookHref,
  getShelfPosition,
  nonEmpty,
  toRoman,
  type CommunityEntry,
} from "@/lib/portfolio";

export function CommunityBook({ entry }: { entry: CommunityEntry }) {
  const position = getShelfPosition("community", entry.slug);
  const volume = `Vol. ${toRoman(position.index + 1)} / ${toRoman(position.total)}`;
  const titleId = `book-title-${entry.slug}`;
  const plates = loadPlates(entry.plates);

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
        </>
      }
      right={
        <div className="flex flex-col gap-2">
          <Prose text={entry.summary} dropCap />
          {nonEmpty(entry.highlights).length > 0 ? (
            <>
              <SmallHeading>Highlights</SmallHeading>
              <NumberedList items={entry.highlights} />
            </>
          ) : null}
          {plates.length > 0 ? (
            <div className="mt-6">
              <PlateViewer plates={plates.slice(0, 1)} />
            </div>
          ) : null}
        </div>
      }
      rightFooter={
        <LinkButtons
          links={[
            { label: "Site", href: entry.links?.site },
            { label: "Telegram", href: entry.links?.telegram },
          ]}
        />
      }
    />
  );
}
