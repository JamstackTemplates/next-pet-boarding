// Content validation with item-specific messages. The layout calls assertValidContent() so a
// mistake in content/ fails the build; tests/content.test.ts exercises each rule.
import type { Business } from '../content/business.ts';
import type { DaycarePass } from '../content/daycare.ts';
import type { Extra } from '../content/extras.ts';
import type { GuestNote } from '../content/guestbook.ts';
import type { HouseRule, PackingItem, Vaccination } from '../content/requirements.ts';
import type { ScheduleItem } from '../content/schedule.ts';
import type { Suite } from '../content/suites.ts';
import type { Webcam } from '../content/webcam.ts';
import { validateHours } from './hours.ts';

export interface SiteContent {
  business: Business;
  suites: Suite[];
  daycarePasses: DaycarePass[];
  daycareHours: Business['frontDesk'];
  extras: Extra[];
  schedule: ScheduleItem[];
  nightChecks: string[];
  vaccinations: Vaccination[];
  houseRules: HouseRule[];
  packingList: PackingItem[];
  webcam: Webcam;
  guestbook: GuestNote[];
}

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;
const AVAILABILITY = new Set(['taking-enquiries', 'waitlist', 'closed']);
const SPECIES = new Set(['dog', 'cat']);
const FOBS = new Set(['raspberry', 'quilt', 'cocoa', 'plum']);

function fail(message: string): never { throw new Error(message); }
const blank = (value: unknown) => typeof value !== 'string' || !value.trim();
const wholeDollars = (value: unknown) => typeof value === 'number' && Number.isInteger(value) && value >= 0;

/** Unique, URL-safe IDs within one collection; names the collection and the offending ID. */
export function checkIds(collection: string, items: readonly { id: string }[]): void {
  if (!items.length) fail(`${collection}: add at least one entry`);
  const seen = new Set<string>();
  for (const [index, item] of items.entries()) {
    if (blank(item.id) || !ID.test(item.id)) fail(`${collection}[${index}]: id "${item.id}" must be lowercase letters, numbers and hyphens`);
    if (seen.has(item.id)) fail(`${collection}: duplicate id "${item.id}"`);
    seen.add(item.id);
  }
}

export function checkBusiness(business: Business): void {
  for (const key of ['name', 'shortName', 'introduction', 'email', 'aroundTheClock'] as const) {
    if (blank(business[key])) fail(`business.${key}: required`);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business.email)) fail('business.email: valid public email required');
  if (business.phone && (!/^\+?[0-9(). -]{5,32}$/.test(business.phone) || business.phone.replace(/\D/g, '').length < 5)) {
    fail('business.phone: use a valid phone number or leave it blank');
  }
  if (business.address) {
    const { street, locality, countryCode } = business.address;
    if (blank(street) || blank(locality) || !/^[A-Z]{2}$/.test(countryCode)) {
      fail('business.address: street, locality and a two-letter country code are required');
    }
  }
  if (business.frontDesk.length) {
    try { validateHours(business.frontDesk); }
    catch (error) { fail('business.frontDesk: ' + (error as Error).message); }
  }
  if (blank(business.enquiries.title) || blank(business.enquiries.introduction)) fail('business.enquiries: title and introduction are required');
  if (!business.enquiries.usefulToInclude.length || business.enquiries.usefulToInclude.some(blank)) fail('business.enquiries.usefulToInclude: add non-empty message suggestions');
}

export function checkSuites(suites: readonly Suite[]): void {
  checkIds('suites', suites);
  const numbers = new Set<number>();
  for (const suite of suites) {
    const where = `suites "${suite.id}"`;
    if (blank(suite.name) || blank(suite.sizeFeet) || blank(suite.bestFor)) fail(`${where}: name, sizeFeet and bestFor are required`);
    if (!SPECIES.has(suite.species)) fail(`${where}: species must be "dog" or "cat"`);
    if (!Number.isInteger(suite.number) || suite.number < 1 || suite.number > 99) fail(`${where}: number must be a whole number from 1 to 99`);
    if (numbers.has(suite.number)) fail(`${where}: room number ${suite.number} is already used`);
    numbers.add(suite.number);
    if (!wholeDollars(suite.nightlyUsd) || suite.nightlyUsd === 0) fail(`${where}: nightlyUsd must be a positive whole number of dollars`);
    if (!Number.isInteger(suite.maxPets) || suite.maxPets < 1) fail(`${where}: maxPets must be at least 1`);
    if (suite.maxPets === 1 && suite.extraPetUsd !== null) fail(`${where}: extraPetUsd must be null when maxPets is 1`);
    if (suite.maxPets > 1 && !wholeDollars(suite.extraPetUsd)) fail(`${where}: extraPetUsd must be a whole number of dollars when maxPets is more than 1`);
    if (!AVAILABILITY.has(suite.availability)) fail(`${where}: availability must be taking-enquiries, waitlist or closed`);
    if (!FOBS.has(suite.fob)) fail(`${where}: fob must be raspberry, quilt, cocoa or plum`);
    if (!suite.features.length || suite.features.some(blank)) fail(`${where}: add at least one non-empty feature`);
  }
  for (const species of SPECIES) {
    if (!suites.some(suite => suite.species === species && suite.featured)) fail(`suites: feature at least one ${species} suite for the Home key rack`);
  }
  if (!suites.some(suite => suite.availability !== 'closed')) fail('suites: at least one suite must not be closed');
}

export function checkDaycare(passes: readonly DaycarePass[], hours: SiteContent['daycareHours']): void {
  checkIds('daycarePasses', passes);
  for (const pass of passes) {
    const where = `daycarePasses "${pass.id}"`;
    if (blank(pass.name) || blank(pass.note)) fail(`${where}: name and note are required`);
    if (!wholeDollars(pass.priceUsd)) fail(`${where}: priceUsd must be a whole number of dollars, 0 or more`);
    if (!['first visit', 'per visit', 'per card'].includes(pass.unit)) fail(`${where}: unit must be "first visit", "per visit" or "per card"`);
    if (pass.unit === 'per card' && (!Number.isInteger(pass.days) || pass.days! < 2 || pass.days! > 40)) fail(`${where}: cards need days between 2 and 40`);
  }
  if (!passes.some(pass => pass.unit === 'per visit' && pass.priceUsd > 0)) fail('daycarePasses: add a paid per-visit pass');
  try { validateHours(hours); } catch (error) { fail(`daycareHours: ${(error as Error).message}`); }
}

export function checkExtras(extras: readonly Extra[]): void {
  checkIds('extras', extras);
  for (const extra of extras) {
    if (blank(extra.name) || blank(extra.note)) fail(`extras "${extra.id}": name and note are required`);
    if (!wholeDollars(extra.priceUsd)) fail(`extras "${extra.id}": priceUsd must be a whole number of dollars, 0 or more`);
    if (!['dog', 'cat', 'all'].includes(extra.appliesTo)) fail(`extras "${extra.id}": appliesTo must be dog, cat or all`);
  }
}

export function checkSchedule(schedule: readonly ScheduleItem[], nightChecks: readonly string[]): void {
  checkIds('schedule', schedule);
  let previous = '';
  for (const item of schedule) {
    const where = `schedule "${item.id}"`;
    if (!CLOCK.test(item.time)) fail(`${where}: time "${item.time}" must be HH:MM in 24-hour time`);
    if (previous && item.time < previous) fail(`${where}: ${item.time} comes before ${previous}; keep entries in time order`);
    previous = item.time;
    if (blank(item.title) || blank(item.description)) fail(`${where}: title and description are required`);
    if (!['dog', 'cat', 'all'].includes(item.for)) fail(`${where}: for must be dog, cat or all`);
  }
  for (const time of nightChecks) if (!CLOCK.test(time)) fail(`nightChecks: "${time}" must be HH:MM`);
}

export function checkRequirements(vaccinations: readonly Vaccination[], rules: readonly HouseRule[], packing: readonly PackingItem[]): void {
  checkIds('vaccinations', vaccinations);
  for (const vaccine of vaccinations) {
    if (!SPECIES.has(vaccine.species)) fail(`vaccinations "${vaccine.id}": species must be dog or cat`);
    if (blank(vaccine.name) || blank(vaccine.timing)) fail(`vaccinations "${vaccine.id}": name and timing are required`);
  }
  for (const species of SPECIES) {
    if (!vaccinations.some(vaccine => vaccine.species === species && vaccine.required)) fail(`vaccinations: list at least one required vaccination for ${species}s`);
  }
  checkIds('houseRules', rules);
  for (const rule of rules) if (blank(rule.text)) fail(`houseRules "${rule.id}": text is required`);
  checkIds('packingList', packing);
  for (const item of packing) if (blank(item.label)) fail(`packingList "${item.id}": label is required`);
}

export function checkWebcam(webcam: Webcam): void {
  try { validateHours(webcam.hours); } catch (error) { fail(`webcam.hours: ${(error as Error).message}`); }
  if (blank(webcam.hoursSummary) || blank(webcam.where)) fail('webcam: hoursSummary and where are required');
  if (!webcam.notes.length || webcam.notes.some(blank)) fail('webcam.notes: add non-empty notes');
  if (webcam.notes.some(note => /https?:\/\//i.test(note))) fail('webcam.notes: never publish the feed link on the website');
}

export function assertValidContent(content: SiteContent): void {
  checkBusiness(content.business);
  checkSuites(content.suites);
  checkDaycare(content.daycarePasses, content.daycareHours);
  checkExtras(content.extras);
  checkSchedule(content.schedule, content.nightChecks);
  checkRequirements(content.vaccinations, content.houseRules, content.packingList);
  checkWebcam(content.webcam);
  checkIds('guestbook', content.guestbook);
  for (const note of content.guestbook) if (blank(note.quote) || blank(note.signedAs)) fail(`guestbook "${note.id}": quote and signedAs are required`);
}
