// Time-dependent status for the front desk, the yard cam and the schedule "now" marker.
// Called only in the browser (components refresh every minute); static output stays neutral.
import { DAYS, validateHours, type Day, type OpeningHours } from './hours.ts';

const toMinutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

/** Weekday and minutes past midnight in the business zone, or null when the zone is unusable. */
export function zonedNow(timeZone: string, now = new Date()): { day: Day; dayIndex: number; minutes: number } | null {
  if (!timeZone) return null;
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now);
  } catch { return null; }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const dayIndex = DAYS.indexOf(part('weekday') as Day);
  if (dayIndex < 0) return null;
  return { day: DAYS[dayIndex], dayIndex, minutes: Number(part('hour')) * 60 + Number(part('minute')) };
}

export type HoursState =
  | { open: true; closes: string }
  | { open: false; opens: string; when: 'today' | 'tomorrow' | Day }
  | { open: false; opens: null };

/** Open/closed state for same-day weekly hours (opening inclusive, closing exclusive). */
export function hoursState(hours: readonly OpeningHours[], timeZone: string, now = new Date()): HoursState | null {
  if (!hours.length) return null;
  validateHours(hours);
  const local = zonedNow(timeZone, now);
  if (!local) return null;
  const today = hours.find(entry => entry.day === local.day)!;
  if (today.opens && today.closes && local.minutes >= toMinutes(today.opens) && local.minutes < toMinutes(today.closes)) {
    return { open: true, closes: today.closes };
  }
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(local.dayIndex + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || local.minutes < toMinutes(entry.opens))) {
      return { open: false, opens: entry.opens, when: offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : day };
    }
  }
  return { open: false, opens: null };
}

/** "07:00" → "7 am", "18:30" → "6:30 pm", "12:00" → "noon". */
export function clockLabel(time: string): string {
  const total = toMinutes(time);
  if (total === 12 * 60) return 'noon';
  const hour = Math.floor(total / 60);
  const minute = total % 60;
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}${minute ? `:${String(minute).padStart(2, '0')}` : ''} ${hour < 12 ? 'am' : 'pm'}`;
}

function whenLabel(when: 'today' | 'tomorrow' | Day): string {
  return when === 'today' || when === 'tomorrow' ? when : `on ${when}`;
}

/** Front desk line, e.g. "Front desk open until 6:30 pm" or "Front desk opens tomorrow at 7 am". */
export function deskLabel(state: HoursState | null): string | null {
  if (!state) return null;
  if (state.open) return `Front desk open until ${clockLabel(state.closes)}`;
  if (state.opens === null) return 'Front desk closed for now';
  return `Front desk opens ${whenLabel(state.when)} at ${clockLabel(state.opens)}`;
}

/** Yard cam line, e.g. "Yard cam is on now" or "Yard cam is back at 8 am on Monday". */
export function camLabel(state: HoursState | null): string | null {
  if (!state) return null;
  if (state.open) return `Yard cam is on now, until ${clockLabel(state.closes)}`;
  if (state.opens === null) return 'The yard cam is resting for now';
  return `Yard cam is off, back at ${clockLabel(state.opens)} ${whenLabel(state.when)}`;
}

/**
 * The latest schedule time that has passed today in the business zone, or null before the first
 * entry (or when the zone is unusable). Every entry at that time is "happening now".
 */
export function currentScheduleTime(times: readonly string[], timeZone: string, now = new Date()): string | null {
  const local = zonedNow(timeZone, now);
  if (!local) return null;
  let latest: string | null = null;
  for (const time of times) if (toMinutes(time) <= local.minutes) latest = time;
  return latest;
}
