// The daycare yard cam note. The site never embeds or links a feed: owners of current guests
// receive the link at check-in. Most frequent edits: `available` and `hours`.
import type { OpeningHours } from '../lib/hours.ts';

export interface Webcam {
  /** false shows "The yard cam is resting for now" and hides the live status. */
  available: boolean;
  /** When the cam runs. Same-day intervals only, in site.config.json's timeZone. */
  hours: OpeningHours[];
  /** Plain-language summary of the hours, shown without JavaScript. Keep it in step with `hours`. */
  hoursSummary: string;
  /** Where the camera points. */
  where: string;
  notes: string[];
}

export const webcam: Webcam = {
  available: true,
  hours: [
    { day: 'Monday', opens: '08:00', closes: '17:00' },
    { day: 'Tuesday', opens: '08:00', closes: '17:00' },
    { day: 'Wednesday', opens: '08:00', closes: '17:00' },
    { day: 'Thursday', opens: '08:00', closes: '17:00' },
    { day: 'Friday', opens: '08:00', closes: '17:00' },
    { day: 'Saturday' },
    { day: 'Sunday' },
  ],
  hoursSummary: 'during daycare, Monday to Friday, 8 am to 5 pm',
  where: 'the daycare play yard only',
  notes: [
    'Suites and the cat rooms have no cameras, so guests can rest in private.',
    'We share the link with owners of current guests at check-in. It isn’t public on this website.',
    'The feed pauses while we clean the yard and in bad weather.',
  ],
};
