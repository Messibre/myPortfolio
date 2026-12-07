import { BookDialog } from "@/components/book/book-dialog";
import { BookTitle, RunningLabel } from "@/components/book/parts";
import { getReferencePosition, hasText, portfolio, toRoman } from "@/lib/portfolio";

const TITLE_ID = "book-title-method";

export function MethodBook() {
  const { method } = portfolio;
  const position = getReferencePosition("/method");
  const steps = (method.steps ?? []).filter((s) => hasText(s.name) && hasText(s.text));

  return (
    <BookDialog
      titleId={TITLE_ID}
      spineHref="/method"
      volumeLabel={`Vol. ${toRoman(position.index + 1)} / ${toRoman(position.total)}`}
      prev={position.prev}
      next={position.next}
      single={
        <div className="mx-auto max-w-xl">
          <RunningLabel>Reference</RunningLabel>
          <BookTitle id={TITLE_ID} title={method.title} />
          <ol className="mt-8 flex flex-col gap-5">
            {steps.map((step, i) => (
              <li key={step.name} className="flex gap-4 border-b border-charcoal/15 pb-5 last:border-b-0">
                <span className="w-8 shrink-0 font-serif text-2xl font-bold leading-none text-charcoal/70" aria-hidden="true">
                  {toRoman(i + 1)}
                </span>
                <p className="font-serif text-base leading-relaxed text-charcoal md:text-[17px]">
                  <strong className="font-bold">{step.name}.</strong> {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      }
    />
  );
}
