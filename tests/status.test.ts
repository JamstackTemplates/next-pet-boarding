import assert from 'node:assert/strict';
import { test } from 'node:test';
import { schedule } from '../content/schedule.ts';
import { webcam } from '../content/webcam.ts';
import { parseOpeningHours } from '../lib/hours.ts';
import { camLabel, clockLabel, currentScheduleTime, deskLabel, hoursState } from '../lib/status.ts';

const ZONE = 'America/Denver';
const openingHours = parseOpeningHours('Mo-Fr 07:00–18:30; Sa 08:00–16:00; Su 15:00–18:00');
const desk = (iso: string, zone = ZONE) => deskLabel(hoursState(openingHours, zone, new Date(iso)));
const cam = (iso: string) => camLabel(hoursState(webcam.hours, ZONE, new Date(iso)));
const now = (iso: string) => currentScheduleTime(schedule.map(item => item.time), ZONE, new Date(iso));

// November 2026 is Mountain Standard Time (UTC−7). 2026-11-16 is a Monday.
test('front desk: opening inclusive, closing exclusive, in the business zone', () => {
  assert.equal(desk('2026-11-16T13:59:00Z'), 'Front desk opens today at 7 am');
  assert.equal(desk('2026-11-16T14:00:00Z'), 'Front desk open until 6:30 pm');
  assert.equal(desk('2026-11-17T01:29:00Z'), 'Front desk open until 6:30 pm'); // Monday 18:29
  assert.equal(desk('2026-11-17T01:30:00Z'), 'Front desk opens tomorrow at 7 am'); // Monday 18:30
  // The zone decides the weekday: 14:00Z Monday is 23:00 Monday in Tokyo but 07:00 in Boulder.
  assert.equal(desk('2026-11-16T14:00:00Z', 'Asia/Tokyo'), 'Front desk opens tomorrow at 7 am');
  assert.equal(desk('2026-11-21T02:00:00Z'), 'Front desk opens tomorrow at 8 am'); // Friday 19:00
});

test('front desk: Saturday hours and Sunday’s afternoon-only window', () => {
  assert.equal(desk('2026-11-21T22:59:00Z'), 'Front desk open until 4 pm'); // Saturday 15:59
  assert.equal(desk('2026-11-21T23:00:00Z'), 'Front desk opens tomorrow at 3 pm'); // Saturday 16:00
  assert.equal(desk('2026-11-22T17:00:00Z'), 'Front desk opens today at 3 pm'); // Sunday 10:00
  assert.equal(desk('2026-11-22T22:00:00Z'), 'Front desk open until 6 pm'); // Sunday 15:00
  assert.equal(desk('2026-11-23T01:00:00Z'), 'Front desk opens tomorrow at 7 am'); // Sunday 18:00
});

test('front desk: local times hold across both DST changes', () => {
  // Spring forward, Sunday 2026-03-08: 15:00 local is 21:00Z (MDT, UTC−6).
  assert.equal(desk('2026-03-08T20:59:00Z'), 'Front desk opens today at 3 pm');
  assert.equal(desk('2026-03-08T21:00:00Z'), 'Front desk open until 6 pm');
  // Monday after, still MDT: 07:00 local is 13:00Z.
  assert.equal(desk('2026-03-09T12:59:00Z'), 'Front desk opens today at 7 am');
  assert.equal(desk('2026-03-09T13:00:00Z'), 'Front desk open until 6:30 pm');
  // Fall back, Sunday 2026-11-01: 15:00 local is 22:00Z (MST, UTC−7).
  assert.equal(desk('2026-11-01T21:59:00Z'), 'Front desk opens today at 3 pm');
  assert.equal(desk('2026-11-01T22:00:00Z'), 'Front desk open until 6 pm');
});

test('front desk: unset hours or unusable zones stay neutral', () => {
  assert.equal(hoursState(parseOpeningHours(''), ZONE), null);
  assert.equal(desk('2026-11-16T14:00:00Z', ''), null);
  assert.equal(desk('2026-11-16T14:00:00Z', 'Mars/Base'), null);
});

test('yard cam: on during weekday daycare hours, back on Monday after the weekend', () => {
  assert.equal(cam('2026-11-16T14:59:00Z'), 'Yard cam is off, back at 8 am today'); // Monday 07:59
  assert.equal(cam('2026-11-16T15:00:00Z'), 'Yard cam is on now, until 5 pm');
  assert.equal(cam('2026-11-17T00:00:00Z'), 'Yard cam is off, back at 8 am tomorrow'); // Monday 17:00
  assert.equal(cam('2026-11-20T23:59:00Z'), 'Yard cam is on now, until 5 pm'); // Friday 16:59
  assert.equal(cam('2026-11-21T00:00:00Z'), 'Yard cam is off, back at 8 am on Monday'); // Friday 17:00
  assert.equal(cam('2026-11-22T19:00:00Z'), 'Yard cam is off, back at 8 am tomorrow'); // Sunday
});

test('schedule: the "now" marker follows the latest passed entry, none before curtains open', () => {
  assert.equal(now('2026-11-16T13:59:00Z'), null); // 06:59
  assert.equal(now('2026-11-16T14:00:00Z'), '07:00');
  assert.equal(now('2026-11-16T14:30:00Z'), '07:30'); // breakfast and daycare arrivals together
  assert.equal(now('2026-11-16T19:00:00Z'), '12:00'); // quiet hour
  assert.equal(now('2026-11-17T06:59:00Z'), '20:30'); // 23:59, still bedtime
  assert.equal(currentScheduleTime(['07:00'], '', new Date()), null);
});

test('clock labels read naturally', () => {
  assert.equal(clockLabel('07:00'), '7 am');
  assert.equal(clockLabel('18:30'), '6:30 pm');
  assert.equal(clockLabel('12:00'), 'noon');
  assert.equal(clockLabel('00:00'), '12 am');
});
