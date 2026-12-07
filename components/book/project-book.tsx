import { BookDialog } from "@/components/book/book-dialog";
import { BookTabs, type BookTab } from "@/components/book/book-tabs";
import { PlateViewer } from "@/components/book/plate-viewer";
import {
  BookTitle,
  LinkButtons,
  MetaRows,
  NumberedList,
  Pitch,
  Prose,
  RunningLabel,
  SmallHeading,
  Stats,
  Tags,
} from "@/components/book/parts";
import { loadPlates } from "@/lib/plates";
import {
  SHELF_LABELS,
  bookHref,
  getShelfPosition,
  hasText,
  nonEmpty,
  toRoman,
  type Project,
} from "@/lib/portfolio";

export function ProjectBook({ project }: { project: Project }) {
  const position = getShelfPosition(project.shelf, project.slug);
  const volume = `Vol. ${toRoman(position.index + 1)} / ${toRoman(position.total)}`;
  const titleId = `book-title-${project.slug}`;
  const plates = loadPlates(project.plates);

  const tabs: BookTab[] = [];
  if (hasText(project.problem)) {
    tabs.push({ id: "story", label: "Story", content: <Prose text={project.problem} dropCap /> });
  }
  if (hasText(project.hardest)) {
    tabs.push({
      id: "challenge",
      label: "Challenge",
      content: (
        <div>
          <SmallHeading>The hardest part</SmallHeading>
          <Prose text={project.hardest} />
        </div>
      ),
    });
  }
  if (nonEmpty(project.highlights).length > 0) {
    tabs.push({ id: "highlights", label: "Highlights", content: <NumberedList items={project.highlights} /> });
  }
  if (plates.length > 0) {
    tabs.push({ id: "plates", label: "Plates", content: <PlateViewer plates={plates} /> });
  }

  return (
    <BookDialog
      titleId={titleId}
      spineHref={bookHref(project.shelf, project.slug)}
      volumeLabel={volume}
      prev={position.prev}
      next={position.next}
      left={
        <>
          <RunningLabel tag={project.shelf === "web3" ? project.chain : undefined}>
            {SHELF_LABELS[project.shelf]}
          </RunningLabel>
          <BookTitle id={titleId} title={project.title} volume={volume} />
          <Pitch>{project.pitch}</Pitch>
          <MetaRows
            rows={[
              ["Year", project.year],
              ["Role", project.role],
              ["Team", project.team],
              ...(project.shelf === "web3" ? ([["Status", project.status]] as [string, string][]) : []),
            ]}
          />
          <Tags items={project.stack} />
          <Stats stats={project.stats} />
        </>
      }
      right={<BookTabs tabs={tabs} />}
      rightFooter={
        <LinkButtons
          links={[
            { label: "Live", href: project.links?.live },
            { label: "Code", href: project.links?.source },
            { label: "Demo", href: project.links?.demo },
            ...(project.links?.repos ?? []),
          ]}
        />
      }
    />
  );
}
