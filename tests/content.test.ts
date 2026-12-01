import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { daycarePasses, lowestDaycare } from '../content/daycare.ts';
import { lowestNightly, suites, type Suite } from '../content/suites.ts';
import { siteContent } from '../lib/content.ts';
import {
  assertValidContent, checkDaycare, checkIds, checkRequirements, checkSchedule, checkSuites, checkWebcam,
} from '../lib/content-checks.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const clone = <T,>(value: T): T => structuredClone(value);
const suite = (id: string) => clone(suites.find(item => item.id === id)!);

test('all shipped content passes validation', () => {
  assert.doesNotThrow(() => assertValidContent(siteContent));
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  for (const tip of business.enquiries.usefulToInclude) assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
});

test('IDs must be unique and URL-safe, and errors name the collection and ID', () => {
  assert.throws(() => checkIds('extras', [{ id: 'bath' }, { id: 'bath' }]), /extras: duplicate id "bath"/);
  assert.throws(() => checkIds('extras', [{ id: 'Going Home' }]), /extras\[0\]: id "Going Home"/);
  assert.throws(() => checkIds('extras', []), /extras: add at least one entry/);
});

test('suite prices, pets and availability are validated per suite', () => {
  const edit = (id: string, change: Partial<Suite>) => suites.map(item => item.id === id ? { ...clone(item), ...change } : item);
  assert.throws(() => checkSuites(edit('hearth-suite', { nightlyUsd: 74.5 })), /suites "hearth-suite": nightlyUsd/);
  assert.throws(() => checkSuites(edit('hearth-suite', { nightlyUsd: 0 })), /suites "hearth-suite": nightlyUsd/);
  assert.throws(() => checkSuites(edit('quiet-cottage', { extraPetUsd: 20 })), /suites "quiet-cottage": extraPetUsd must be null/);
  assert.throws(() => checkSuites(edit('family-den', { extraPetUsd: null })), /suites "family-den": extraPetUsd/);
  assert.throws(() => checkSuites(edit('family-den', { maxPets: 0 })), /suites "family-den": maxPets/);
  assert.throws(() => checkSuites(edit('cat-loft', { availability: 'booked' as never })), /suites "cat-loft": availability/);
  assert.throws(() => checkSuites(edit('cat-loft', { number: 1 })), /suites "cat-loft": room number 1 is already used/);
  assert.throws(() => checkSuites(edit('cat-loft', { featured: false })), /feature at least one cat suite/);
});

test('the "from" prices follow the content', () => {
  assert.equal(lowestNightly(), 38);
  assert.equal(lowestDaycare(), 28);
  // A closed suite never sets the starting price.
  assert.equal(lowestNightly(suites.map(item => item.id === 'cat-loft' ? { ...item, availability: 'closed' as const } : item)), 58);
  assert.equal(lowestDaycare(daycarePasses.map(pass => pass.id === 'half-day' ? { ...pass, priceUsd: 30 } : pass)), 30);
});

test('common owner edit: a suite moves to the waitlist with a new price', () => {
  const edited = suites.map(item => item.id === 'hearth-suite' ? { ...item, availability: 'waitlist' as const, nightlyUsd: 78 } : item);
  assert.doesNotThrow(() => checkSuites(edited));
  const offer = (list: Suite[]) => list.find(item => item.id === 'hearth-suite')!;
  assert.equal(offer(edited).nightlyUsd, 78);
  assert.equal(lowestNightly(edited), 38);
});

test('daycare passes need whole-dollar prices and cards need a day count', () => {
  const passes = clone(daycarePasses);
  passes.find(pass => pass.id === 'ten-days')!.days = undefined;
  assert.throws(() => checkDaycare(passes, siteContent.daycareHours), /daycarePasses "ten-days": cards need days/);
  const priced = clone(daycarePasses);
  priced.find(pass => pass.id === 'full-day')!.priceUsd = -1;
  assert.throws(() => checkDaycare(priced, siteContent.daycareHours), /daycarePasses "full-day": priceUsd/);
});

test('the schedule stays in time order with valid times', () => {
  const swapped = clone(siteContent.schedule);
  [swapped[3], swapped[4]] = [swapped[4], swapped[3]];
  assert.throws(() => checkSchedule(swapped, siteContent.nightChecks), /schedule "morning-play": 09:00 comes before 10:00/);
  const bad = clone(siteContent.schedule);
  bad[0].time = '7:00';
  assert.throws(() => checkSchedule(bad, siteContent.nightChecks), /schedule "wake-up": time "7:00"/);
});

test('each species keeps at least one required vaccination', () => {
  const optionalCats = siteContent.vaccinations.map(vaccine => vaccine.species === 'cat' ? { ...vaccine, required: false } : vaccine);
  assert.throws(() => checkRequirements(optionalCats, siteContent.houseRules, siteContent.packingList), /required vaccination for cats/);
  assert.ok(siteContent.houseRules.some(rule => /48 hours/.test(rule.text)), 'house rules keep the 48-hour records rule');
});

test('the yard cam note never publishes a feed link and keeps same-day hours', () => {
  assert.throws(() => checkWebcam({ ...clone(siteContent.webcam), notes: ['Watch at https://cam.example.com'] }), /never publish the feed link/);
  const overnight = clone(siteContent.webcam);
  overnight.hours[0] = { day: 'Monday', opens: '20:00', closes: '02:00' };
  assert.throws(() => checkWebcam(overnight), /webcam.hours: .*Monday/);
});

test('structured data is a LocalBusiness derived from content, with only open suites offered', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'LocalBusiness');
  assert.equal(data.address?.streetAddress, business.address?.street);
  assert.equal(data.address?.addressCountry, business.address?.countryCode);
  assert.equal(data.telephone, business.phone || undefined);
  const openDays = business.frontDesk.filter(day => day.opens).length;
  assert.equal(data.openingHoursSpecification?.length, openDays || undefined);
  const names = data.hasOfferCatalog.itemListElement.map(offer => offer.name);
  assert.ok(names.some(name => name.startsWith('Garden Room')));
  assert.ok(!names.some(name => name.startsWith('Library Suite')), 'closed suites are not offered');
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('copy describes enquiries, never confirmed bookings or payments', () => {
  const root = new URL('..', import.meta.url).pathname;
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.(tsx?|mdx?)$/.test(name)) files.push(path);
    }
  };
  for (const dir of ['app', 'components', 'content']) walk(join(root, dir));
  const allowed = /Nothing is booked until we confirm|nothing is booked until we confirm/g;
  const forbidden = /\b(booked|reserved|reservation|booking confirmed|confirmed booking|book now|pay now|deposit|checkout payment)\b/i;
  for (const file of files) {
    const text = readFileSync(file, 'utf8').replace(allowed, '');
    const match = text.match(forbidden);
    assert.equal(match, null, `${file.slice(root.length)}: "${match?.[0]}" implies a confirmed booking or payment; describe an enquiry instead`);
  }
});
