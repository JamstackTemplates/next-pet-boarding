// Dog daycare passes and hours, shown on /suites/ (Daycare) and summarised on Home.
// Most frequent edits: priceUsd and notes.
import type { OpeningHours } from '../lib/hours.ts';

export type PassUnit = 'first visit' | 'per visit' | 'per card';

export interface DaycarePass {
  /** Stable, URL-safe ID. */
  id: string;
  name: string;
  /** Whole US dollars; 0 means free. */
  priceUsd: number;
  unit: PassUnit;
  note: string;
  /** Number of days on a card; shown as punched holes. Only for 'per card'. */
  days?: number;
}

export const daycarePasses: DaycarePass[] = [
  { id: 'trial-day', name: 'Temperament trial', priceUsd: 0, unit: 'first visit', note: 'Required before daycare or a first stay. A half day with a small, calm group.' },
  { id: 'half-day', name: 'Half day', priceUsd: 28, unit: 'per visit', note: 'Up to five hours, including a rest.' },
  { id: 'full-day', name: 'Full day', priceUsd: 42, unit: 'per visit', note: 'Includes quiet hour and the afternoon trail walk.' },
  { id: 'ten-days', name: 'Ten-day card', priceUsd: 380, unit: 'per card', days: 10, note: 'Use within four months.' },
  { id: 'twenty-days', name: 'Twenty-day card', priceUsd: 720, unit: 'per card', days: 20, note: 'Use within six months.' },
];

/** Daycare drop-off to pick-up, same-day intervals only, in site.config.json's timeZone. */
export const daycareHours: OpeningHours[] = [
  { day: 'Monday', opens: '07:30', closes: '18:00' },
  { day: 'Tuesday', opens: '07:30', closes: '18:00' },
  { day: 'Wednesday', opens: '07:30', closes: '18:00' },
  { day: 'Thursday', opens: '07:30', closes: '18:00' },
  { day: 'Friday', opens: '07:30', closes: '18:00' },
  { day: 'Saturday' },
  { day: 'Sunday' },
];

/** Lowest paid per-visit price, for "from $28". */
export function lowestDaycare(list: readonly DaycarePass[] = daycarePasses): number {
  const visits = list.filter(pass => pass.unit === 'per visit' && pass.priceUsd > 0);
  if (!visits.length) throw new Error('daycarePasses: add at least one paid per-visit pass to quote a starting price');
  return Math.min(...visits.map(pass => pass.priceUsd));
}
