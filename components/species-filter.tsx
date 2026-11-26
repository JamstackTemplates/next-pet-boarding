'use client';

import { useEffect, useState } from 'react';

export type FilterValue = 'all' | 'dog' | 'cat';

/**
 * Luggage-label tabs that filter by species. They set data-filter on the target element and CSS
 * hides non-matching [data-species] / [data-for] items. Without JavaScript the tabs are not
 * rendered and everything stays visible.
 */
export function SpeciesFilter({ target, label, options, counts, noun }: {
  /** id of the element that contains the filterable items. */
  target: string;
  label: string;
  options: { value: FilterValue; label: string }[];
  /** How many items each option shows, for the announcement. */
  counts: Record<FilterValue, number>;
  noun: { one: string; many: string };
}) {
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState<FilterValue>('all');

  useEffect(() => setReady(true), []);
  useEffect(() => {
    const element = document.getElementById(target);
    if (element) element.dataset.filter = value;
  }, [target, value]);

  if (!ready) return null;
  const count = counts[value];
  return <div className="no-print flex flex-wrap items-center gap-x-4 gap-y-2">
    <div role="group" aria-label={label} aria-controls={target} className="flex flex-wrap gap-2">
      {options.map(option => <button key={option.value} type="button" aria-pressed={value === option.value}
        onClick={() => setValue(option.value)}
        className="relative rounded-r-full border-2 border-ink py-1.5 pr-5 pl-7 text-[.95rem] font-semibold transition-colors before:absolute before:top-1/2 before:left-2.5 before:h-2 before:w-2 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-current aria-pressed:bg-ink aria-pressed:text-paper">
        {option.label}
      </button>)}
    </div>
    <p className="text-[.95rem] text-muted" role="status" aria-live="polite">Showing {count} {count === 1 ? noun.one : noun.many}</p>
  </div>;
}
