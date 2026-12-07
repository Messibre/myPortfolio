import { BookDialog } from "@/components/book/book-dialog";
import { BookTitle, RunningLabel } from "@/components/book/parts";
import { SHELF_LABELS, getReferencePosition, hasText, portfolio, toRoman } from "@/lib/portfolio";

const TITLE_ID = "book-title-method";

type Step = { name: string; text: string };

function StepList({ steps, offset }: { steps: Step[]; offset: number }) {
  return (
    <ol className="flex flex-col gap-3" start={offset + 1}>
      {steps.map((step, i) => (
        <li key={step.name} className="flex gap-3 border-b border-charcoal/15 pb-3 last:border-b-0 last:pb-0">
          <span className="w-7 shrink-0 font-serif text-lg font-bold leading-6 text-charcoal/60" aria-hidden="true">
            {toRoman(offset + i + 1)}
          </span>
          <div>
            <h2 className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-charcoal">{step.name}</h2>
            <p className="text-pretty font-serif text-sm leading-relaxed text-charcoal">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function MethodBook() {
  const { method } = portfolio;
  const position = getReferencePosition("/method");
  const steps = (method.steps ?? []).filter((s) => hasText(s.name) && hasText(s.text));
  const split = Math.min(2, steps.length);

  return (
    <BookDialog
      titleId={TITLE_ID}
      spineHref="/method"
      volumeLabel={`Vol. ${toRoman(position.index + 1)} / ${toRoman(position.total)}`}
      prev={position.prev}
      next={position.next}
      left={
        <>
          <RunningLabel>{SHELF_LABELS.web3}</RunningLabel>
          <BookTitle id={TITLE_ID} title={method.title} />
          {hasText(method.intro) ? (
            <p className="mb-4 text-pretty font-serif text-sm italic leading-relaxed text-charcoal/90">
              {method.intro}
            </p>
          ) : null}
          <StepList steps={steps.slice(0, split)} offset={0} />
        </>
      }
      right={<StepList steps={steps.slice(split)} offset={split} />}
    />
  );
}
