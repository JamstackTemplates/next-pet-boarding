'use client';

import { useEffect, useState, type ReactNode } from 'react';
import type { OpeningHours } from '../lib/hours';
import { camLabel, deskLabel, hoursState, type HoursState } from '../lib/status';
import { site } from '../lib/site';

/** Recomputes a status every minute in the browser. Static and no-JS output render nothing (null). */
function useHoursState(hours: readonly OpeningHours[], enabled = true): HoursState | null {
  const [state, setState] = useState<HoursState | null>(null);
  useEffect(() => {
    if (!enabled) { setState(null); return; }
    const update = () => setState(hoursState(hours, site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, enabled]);
  return state;
}

/**
 * "Front desk open until 6:30 pm" with a lamp that is lit while open. Before JavaScript runs it
 * renders an empty, polite live region so static pages make no claim about the current time.
 */
export function DeskStatus({ hours, className = '' }: { hours: readonly OpeningHours[]; className?: string }) {
  const state = useHoursState(hours);
  const label = deskLabel(state);
  return <p className={`flex min-h-6 items-center gap-2 ${className}`} role="status" aria-live="polite">
    {label ? <>
      <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-current ${state?.open ? 'bg-mustard shadow-[0_0_8px_var(--mustard)]' : 'bg-transparent'}`} />
      <span>{label}</span>
    </> : null}
  </p>;
}

/**
 * Wraps the yard cam art and sets data-cam="on" | "off" so the REC lamp glows only while the cam
 * runs. The status line appears only in the browser; the neutral hours line is always shown.
 */
export function YardCamStatus({ hours, available, children, className = '' }: {
  hours: readonly OpeningHours[];
  available: boolean;
  children: ReactNode;
  className?: string;
}) {
  const state = useHoursState(hours, available);
  const label = available ? camLabel(state) : null;
  return <div className={className} data-cam={available && state?.open ? 'on' : 'off'}>
    {children}
    <p className="mt-4 min-h-7 font-display text-xl" role="status" aria-live="polite">{label}</p>
  </div>;
}
