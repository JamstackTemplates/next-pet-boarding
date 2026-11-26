import type { ReactNode } from 'react';
import type { ScheduleItem } from '../content/schedule';
import { site } from '../lib/site';
import { clockLabel } from '../lib/status';
import { timeZoneLabel } from '../lib/time-zone';
import { Curtains, MoonLamp } from './art/vignettes';
import { Register } from './register';
import { SpeciesFilter } from './species-filter';
import { SectionHeading } from './ui';

type ContentProps = { children: ReactNode };
const REGISTER_ID = 'register';

/** The whole day as a guest register spread, with Dogs / Cats / Everyone tabs. */
function RegisterSection({ children, items }: ContentProps & { items: readonly ScheduleItem[] }) {
  const count = (who: 'dog' | 'cat') => items.filter(item => item.for === who || item.for === 'all').length;
  const zone = timeZoneLabel(site.timeZone);
  return <section className="wrap pt-16" aria-labelledby="register-heading">
    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <div>{children}</div>
      <SpeciesFilter target={REGISTER_ID} label="Show the day for" noun={{ one: 'entry', many: 'entries' }}
        counts={{ all: items.length, dog: count('dog'), cat: count('cat') }}
        options={[{ value: 'all', label: 'Everyone' }, { value: 'dog', label: 'Dogs' }, { value: 'cat', label: 'Cats' }]} />
    </div>
    <div className="mt-10">
      <Register items={items} id={REGISTER_ID} />
    </div>
    {zone ? <p className="mt-3 text-[.9rem] text-muted">Times shown in {zone}.</p> : null}
  </section>;
}
function RegisterHeading({ children }: ContentProps) {
  return <SectionHeading id="register-heading">{children}</SectionHeading>;
}
function RegisterIntro({ children }: ContentProps) {
  return <p className="mt-3 max-w-(--measure) text-muted">{children}</p>;
}
export const DayRegister = Object.assign(RegisterSection, { Heading: RegisterHeading, Introduction: RegisterIntro });

/** Quiet hour: a dim full-bleed band with drawn curtains. */
function QuietSection({ children }: ContentProps) {
  return <section className="mt-24 bg-night py-20 text-night-ink" aria-labelledby="quiet-hour">
    <div className="wrap grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
      <Curtains className="mx-auto w-full max-w-md" />
      <div>{children}</div>
    </div>
  </section>;
}
function QuietHeading({ children }: ContentProps) {
  return <SectionHeading id="quiet-hour" size="xl">{children}</SectionHeading>;
}
function QuietText({ children }: ContentProps) {
  return <p className="mt-4 max-w-(--measure) text-[1.08rem] text-night-muted">{children}</p>;
}
export const QuietHour = Object.assign(QuietSection, { Heading: QuietHeading, Text: QuietText });

/** Overnight note: a small moon-and-lamp vignette with the night checks. */
function OvernightSection({ children, checks }: ContentProps & { checks: readonly string[] }) {
  return <section className="wrap mt-24 grid items-center gap-8 sm:grid-cols-[10rem_1fr] md:max-w-4xl" aria-labelledby="overnight">
    <MoonLamp className="w-36 sm:w-40" />
    <div>
      {children}
      <ul className="mt-4 flex flex-wrap gap-3" aria-label="Night checks">
        {checks.map(time => <li key={time} className="rounded-full border-2 border-ink px-4 py-1 font-semibold tabular-nums">
          <time dateTime={time}>{clockLabel(time)}</time>
        </li>)}
      </ul>
    </div>
  </section>;
}
function OvernightHeading({ children }: ContentProps) {
  return <SectionHeading id="overnight" size="md">{children}</SectionHeading>;
}
function OvernightText({ children }: ContentProps) {
  return <p className="mt-3 text-muted">{children}</p>;
}
export const Overnight = Object.assign(OvernightSection, { Heading: OvernightHeading, Text: OvernightText });
