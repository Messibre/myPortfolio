"use client";

import { useId, useRef, useState } from "react";

export interface BookTab {
  id: string;
  label: string;
  content: React.ReactNode;
}

/** Bookmark-ribbon tabs following the WAI-ARIA tabs pattern. All panels are server-rendered. */
export function BookTabs({ tabs }: { tabs: BookTab[] }) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (tabs.length === 0) return null;
  if (tabs.length === 1) return <div>{tabs[0].content}</div>;

  function focusTab(index: number) {
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      focusTab(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      focusTab(index - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusTab(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusTab(tabs.length - 1);
    }
  }

  return (
    <div>
      <div role="tablist" aria-label="Book sections" className="mb-6 flex flex-wrap gap-1.5">
        {tabs.map((tab, i) => {
          const selected = i === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`ribbon relative min-h-11 px-4 pb-3 pt-2 font-mono text-xs uppercase tracking-[0.18em] transition-colors ${
                selected
                  ? "bg-charcoal text-parchment-light"
                  : "bg-charcoal/[0.08] text-ink-muted hover:bg-charcoal/[0.14] hover:text-charcoal"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${baseId}-panel-${tab.id}`}
          aria-labelledby={`${baseId}-tab-${tab.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="outline-none"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
