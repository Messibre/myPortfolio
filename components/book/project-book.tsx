import { Code, ExternalLink, Play } from "lucide-react";
import { BookDialog } from "@/components/book/book-dialog";
import { BookPlate } from "@/components/book/plate-viewer";
import { AwardPills, BookTitle, FieldList, LinkButtons, Prose, RunningLabel, Tags } from "@/components/book/parts";
import { loadPlates } from "@/lib/plates";
import { bookHref, getLibraryPosition, hasText, nonEmpty, SHELF_LABELS, type Project } from "@/lib/portfolio";

export function ProjectBook({ project }: { project: Project }) {
  const href = bookHref(project.shelf, project.slug);
  const position = getLibraryPosition(href);
  const titleId = `book-title-${project.slug}`;
  const [plate] = loadPlates(project.plates);
  const summary = hasText(project.summary) ? project.summary : project.pitch;
  const isWeb3 = project.shelf === "web3";
  const tags =
    isWeb3 && hasText(project.chain)
      ? [project.chain, ...nonEmpty(project.stack).filter((s) => s !== project.chain)]
      : project.stack;

  return (
    <BookDialog
      titleId={titleId}
      spineHref={href}
      volumeLabel={position.volumeLabel}
      prev={position.prev}
      next={position.next}
      left={
        <>
          <RunningLabel>{SHELF_LABELS[project.shelf]}</RunningLabel>
          <BookTitle id={titleId} title={project.title} />
          <AwardPills badges={project.badges} />
          <FieldList
            fields={[
              { label: "Year", value: project.year },
              { label: "Role", value: project.role },
              { label: "Team", value: project.team },
              ...(isWeb3 ? [{ label: "Network", value: project.status }] : []),
            ]}
          />
          {nonEmpty(tags).length > 0 ? (
            <div className="mb-6">
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">Stack</p>
              <Tags items={tags} />
            </div>
          ) : null}
        </>
      }
      right={
        <>
          <RunningLabel>The Story</RunningLabel>
          <Prose text={summary} />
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
            { label: "Visit site", href: project.links?.live, icon: ExternalLink },
            { label: "Source code", href: project.links?.source, icon: Code },
            { label: "Watch demo", href: project.links?.demo, icon: Play },
            ...(project.links?.repos ?? []).map((repo) => ({ ...repo, icon: Code })),
          ]}
        />
      }
    />
  );
}
