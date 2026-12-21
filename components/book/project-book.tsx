import { Code, Globe, Play } from "lucide-react";
import { BookDialog } from "@/components/book/book-dialog";
import { BookPlate } from "@/components/book/plate-viewer";
import { AwardPills, BookTitle, LinkButtons, Pitch, Prose, RoleLine, Tags } from "@/components/book/parts";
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
          <Pitch text={project.pitch !== summary ? project.pitch : ""} />
          <RoleLine parts={[project.role]} />
          <Tags items={tags} max={6} />
        </>
      }
      leftFooter={
        <LinkButtons
          links={[
            { label: "Visit site", href: project.links?.live, icon: Globe },
            { label: "Source code", href: project.links?.source, icon: Code },
            { label: "Watch demo", href: project.links?.demo, icon: Play },
            ...(project.links?.repos ?? []).map((repo) => ({ ...repo, icon: Code })),
          ]}
        />
      }
      right={
        <>
          {plate ? <BookPlate plate={plate} fill /> : null}
          <div className={plate ? "mt-5" : ""}>
            <Prose text={summary} />
          </div>
        </>
      }
    />
  );
}
