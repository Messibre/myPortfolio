import { BookDialog } from "@/components/book/book-dialog";
import { BookPlate } from "@/components/book/plate-viewer";
import { AwardPills, BookTitle, LinkButtons, Prose, Tags } from "@/components/book/parts";
import { loadPlates } from "@/lib/plates";
import { bookHref, getLibraryPosition, hasText, nonEmpty, type Project } from "@/lib/portfolio";

export function ProjectBook({ project }: { project: Project }) {
  const href = bookHref(project.shelf, project.slug);
  const position = getLibraryPosition(href);
  const titleId = `book-title-${project.slug}`;
  const [plate] = loadPlates(project.plates);
  const summary = hasText(project.summary) ? project.summary : project.pitch;
  const tags =
    project.shelf === "web3" && hasText(project.chain)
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
          <AwardPills badges={project.badges} />
          <BookTitle id={titleId} title={project.title} />
          {hasText(project.role) ? (
            <p className="mb-5 font-serif text-base italic text-charcoal/90">{project.role}</p>
          ) : null}
          <Tags items={tags} max={6} />
        </>
      }
      right={
        <>
          {plate ? <BookPlate plate={plate} /> : null}
          <Prose text={summary} large={!plate} />
        </>
      }
      rightFooter={
        <LinkButtons
          links={[
            { label: "Visit site", href: project.links?.live },
            { label: "View code", href: project.links?.source },
            { label: "Watch demo", href: project.links?.demo },
            ...(project.links?.repos ?? []),
          ]}
        />
      }
    />
  );
}
