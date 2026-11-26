// All site content in one object, validated once at build time (see app/layout.tsx).
import { business } from '../content/business.ts';
import { daycareHours, daycarePasses } from '../content/daycare.ts';
import { extras } from '../content/extras.ts';
import { guestbook } from '../content/guestbook.ts';
import { houseRules, packingList, vaccinations } from '../content/requirements.ts';
import { nightChecks, schedule } from '../content/schedule.ts';
import { suites } from '../content/suites.ts';
import { webcam } from '../content/webcam.ts';
import type { SiteContent } from './content-checks.ts';

export const siteContent: SiteContent = {
  business, suites, daycarePasses, daycareHours, extras, schedule, nightChecks,
  vaccinations, houseRules, packingList, webcam, guestbook,
};

/** "$38", or "No charge" for 0. */
export function usd(amount: number): string {
  return amount === 0 ? 'No charge' : `$${amount.toLocaleString('en-US')}`;
}
