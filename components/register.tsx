'use client';

import { useEffect, useState } from 'react';
import type { ScheduleItem } from '../content/schedule';
import { clockLabel, currentScheduleTime } from '../lib/status';
import { site } from '../lib/site';
import { Icon } from './art/icons';
import { Ribbon } from './art/vignettes';

const WHO: Record<ScheduleItem['for'], string> = { all: 'Everyone', dog: 'Dogs', cat: 'Cats' };

/**
 * The daily schedule as a ruled guest-register spread. In the browser it marks the entries that
 * are happening now (latest time passed in the business zone, refreshed every minute). Static and
 * no-JS output shows the full register with no marker. Filtering is done by SpeciesFilter via
 * data-filter on the register's id.
 */
export function Register({ items, id }: { items: readonly ScheduleItem[]; id: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setNow(currentScheduleTime(items.map(item => item.time), site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [items]);

  const half = Math.ceil(items.length / 2);
  const pages = [items.slice(0, half), items.slice(half)];
  return <div id={id} className="relative">
    <Ribbon className="absolute -top-3 right-3 z-10 h-24 w-6" />
    <div className="grid overflow-hidden rounded-lg border-2 border-ink shadow-[var(--card-shadow)] lg:grid-cols-2">
      {pages.map((page, index) => <ol key={index} start={index === 0 ? 1 : half + 1}
        className={`ledger m-0 list-none px-0 pt-[2.25rem] pb-[2.25rem] ${index === 0 ? 'lg:border-r-2 lg:border-r-line lg:shadow-[inset_-18px_0_24px_-22px_rgba(0,0,0,.45)]' : 'lg:shadow-[inset_18px_0_24px_-22px_rgba(0,0,0,.45)]'}`}>
        {page.map(item => {
          const current = now !== null && item.time === now;
          return <li key={item.id} data-for={item.for} id={`at-${item.id}`}
            className={`relative grid grid-cols-[3.4rem_1fr] items-start gap-x-3 py-[.55rem] pr-9 ${current ? 'bg-[color-mix(in_srgb,var(--mustard)_22%,transparent)]' : ''}`}>
            <time dateTime={item.time} className="pt-1.5 pr-1 text-right text-[.72rem] leading-tight font-bold whitespace-nowrap text-muted tabular-nums">{clockLabel(item.time)}</time>
            <div className="pl-2">
              <p className="flex flex-wrap items-baseline gap-x-3">
                <span className="font-hand text-[1.9rem] text-pen">{item.title}</span>
                <span className="inline-flex items-center gap-1 text-[.78rem] font-semibold text-muted"><Icon name={item.icon} className="h-4 w-4" />{WHO[item.for]}</span>
                {current ? <strong className="rounded-full bg-primary px-2 py-0.5 text-[.72rem] text-on-primary">Happening now</strong> : null}
              </p>
              <p className="mt-0.5 text-[.95rem] leading-[1.45]">{item.description}</p>
            </div>
          </li>;
        })}
      </ol>)}
    </div>
  </div>;
}
