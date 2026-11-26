import type { ReactNode } from 'react';
import { daycareHours, type DaycarePass } from '../content/daycare';
import type { Extra } from '../content/extras';
import { availabilityLabel, speciesLabel, type Suite } from '../content/suites';
import { usd } from '../lib/content';
import { DAYS } from '../lib/hours';
import { clockLabel } from '../lib/status';
import { Icon } from './art/icons';
import { FobShape, KeyRack } from './art/key-fob';
import { PawStamp } from './art/vignettes';
import { SpeciesFilter } from './species-filter';
import { SectionHeading } from './ui';

type ContentProps = { children: ReactNode };

/** Three small fobs for the page head. */
export function FobCluster() {
  return <div className="flex items-start gap-2 pr-4" aria-hidden="true">
    <FobShape colour="quilt" className="h-36 w-auto rotate-[8deg]" />
    <FobShape colour="raspberry" className="-mt-2 h-44 w-auto -rotate-3" />
    <FobShape colour="plum" className="h-32 w-auto rotate-[14deg]" />
  </div>;
}

/* ------------------------------------------------- Rack + room cards */

const LIST_ID = 'suite-list';

/** The full key rack and the room cards, filterable together by species. */
function SuitesSection({ children, suites }: ContentProps & { suites: readonly Suite[] }) {
  const dogs = suites.filter(suite => suite.species === 'dog').length;
  return <section id={LIST_ID} className="pt-16" aria-labelledby="suites-heading">
    <div className="wrap grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
      <div>{children}</div>
      <SpeciesFilter target={LIST_ID} label="Show suites for" noun={{ one: 'suite', many: 'suites' }}
        counts={{ all: suites.length, dog: dogs, cat: suites.length - dogs }}
        options={[{ value: 'all', label: 'All' }, { value: 'dog', label: 'Dogs' }, { value: 'cat', label: 'Cats' }]} />
    </div>
    <div className="wrap mt-10">
      <KeyRack suites={suites} label="All suites" linkFor={suite => `/suites/#${suite.id}`} />
    </div>
    <div className="wrap mt-12 grid gap-16">
      {suites.map((suite, index) => <RoomCard key={suite.id} suite={suite} flip={index % 2 === 1} />)}
    </div>
  </section>;
}
function SuitesHeading({ children }: ContentProps) {
  return <SectionHeading id="suites-heading">{children}</SectionHeading>;
}
function SuitesIntro({ children }: ContentProps) {
  return <p className="mt-3 max-w-(--measure) text-muted">{children}</p>;
}
export const Suites = Object.assign(SuitesSection, { Heading: SuitesHeading, Introduction: SuitesIntro });

function RoomCard({ suite, flip }: { suite: Suite; flip: boolean }) {
  const closed = suite.availability === 'closed';
  return <article id={suite.id} data-species={suite.species} className={`relative scroll-mt-8 md:w-[82%] ${flip ? 'md:ml-auto' : ''}`} aria-labelledby={`${suite.id}-name`}>
    {/* The suite's fob hangs over the card's top corner */}
    <div className={`absolute -top-8 z-10 ${flip ? 'right-4 rotate-6 md:-right-10' : 'left-4 -rotate-6 md:-left-10'}`} aria-hidden="true">
      <div className="relative w-20">
        <FobShape colour={suite.fob} className="h-36 w-20" />
        <span className="absolute inset-x-0 top-[2.9rem] text-center font-display text-[1.7rem] font-bold text-fob-ink">{suite.number}</span>
      </div>
    </div>
    <div className={`stitched raised rounded-[1.4rem] border-2 border-ink px-6 pt-24 pb-8 sm:px-10 md:pt-10 ${flip ? 'md:pr-24' : 'md:pl-24'}`}>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="pen">Suite {suite.number}, for {speciesLabel[suite.species].many.toLowerCase()}</p>
          <h3 id={`${suite.id}-name`} className="mt-1 text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold">{suite.name}</h3>
          <p className="mt-2 text-[1.08rem] text-muted">Best for {suite.bestFor.charAt(0).toLowerCase() + suite.bestFor.slice(1)}. {suite.sizeFeet}.</p>
          <ul className="mt-5 grid gap-2">
            {suite.features.map(feature => <li key={feature} className="flex items-start gap-3"><Icon name="paw" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{feature}</li>)}
          </ul>
        </div>
        <dl className="grid content-start gap-3 border-t-2 border-dashed border-line pt-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-8">
          <div>
            <dt className="text-[.9rem] text-muted">Per night</dt>
            <dd className="m-0 font-display text-[2.4rem] leading-none font-bold">{usd(suite.nightlyUsd)}</dd>
          </div>
          <div>
            <dt className="text-[.9rem] text-muted">{suite.maxPets > 1 ? 'Each extra pet from your household' : 'Sharing'}</dt>
            <dd className="m-0 font-semibold">{suite.extraPetUsd !== null ? `${usd(suite.extraPetUsd)} a night, up to ${suite.maxPets} pets` : 'One guest only'}</dd>
          </div>
          <div>
            <dt className="sr-only">Availability</dt>
            <dd className={`m-0 inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-[.92rem] font-semibold ${closed ? 'border-dashed border-muted text-muted' : 'border-ink'}`}>
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${suite.availability === 'taking-enquiries' ? 'bg-mustard' : suite.availability === 'waitlist' ? 'bg-quilt' : 'border-2 border-muted'}`} />
              {availabilityLabel[suite.availability]}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </article>;
}

/* ------------------------------------------------ Every stay includes */

function IncludesSection({ children }: ContentProps) {
  return <section className="wrap mt-24 grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-start" aria-labelledby="includes">{children}</section>;
}
function IncludesHeading({ children }: ContentProps) {
  return <div><SectionHeading id="includes" size="md" className="max-w-[12ch]">{children}</SectionHeading></div>;
}
function IncludesList({ children }: ContentProps) {
  return <ul className="ledger m-0 list-none rounded-md border-2 border-ink py-[2.25rem] pr-6 pl-[4.4rem] shadow-[var(--card-shadow)]">{children}</ul>;
}
function IncludesItem({ children }: ContentProps) {
  return <li className="flex min-h-[2.25rem] items-center text-[1.05rem]">{children}</li>;
}
export const Includes = Object.assign(IncludesSection, { Heading: IncludesHeading, List: IncludesList, Item: IncludesItem });

/* ------------------------------------------------------------ Daycare */

function DaycareSection({ children, passes }: ContentProps & { passes: readonly DaycarePass[] }) {
  const card = passes.find(pass => pass.unit === 'per card');
  return <section id="daycare" className="relative mt-24 scroll-mt-8 bg-paper-deep py-20" aria-labelledby="daycare-heading">
    <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <div>
        {children}
        {card ? <PunchCard pass={card} /> : null}
      </div>
      <PassList passes={passes} />
    </div>
  </section>;
}
function DaycareHeading({ children }: ContentProps) {
  return <SectionHeading id="daycare-heading">{children}</SectionHeading>;
}
function DaycareText({ children }: ContentProps) {
  return <p className="mt-4 max-w-(--measure) text-muted">{children}</p>;
}
/** Daycare drop-off hours from content/daycare.ts, grouped. */
function DaycareHoursLine() {
  const open = DAYS.filter(day => daycareHours.find(entry => entry.day === day)?.opens);
  const first = daycareHours.find(entry => entry.opens)!;
  const same = open.every(day => {
    const entry = daycareHours.find(value => value.day === day)!;
    return entry.opens === first.opens && entry.closes === first.closes;
  });
  const days = open.length === 5 && open[0] === 'Monday' && open[4] === 'Friday' ? 'Monday to Friday' : open.join(', ');
  return <p className="mt-5 flex items-center gap-3 font-semibold"><Icon name="clock" className="h-6 w-6 text-primary" />
    {same ? `${days}, ${clockLabel(first.opens!)} to ${clockLabel(first.closes!)}` : `Open ${days}`}
  </p>;
}
function PunchCard({ pass }: { pass: DaycarePass }) {
  const days = pass.days ?? 10;
  return <div className="art relative mt-10 max-w-md -rotate-2 rounded-xl border-2 border-ink bg-surface p-5 shadow-[var(--card-shadow)]" aria-hidden="true">
    <div className="flex items-baseline justify-between">
      <p className="font-display text-xl font-bold">{pass.name}</p>
      <p className="pen">Name: Biscuit</p>
    </div>
    <div className="mt-4 grid grid-cols-5 gap-3">
      {Array.from({ length: Math.min(days, 10) }, (_, i) => <span key={i} className={`grid aspect-square place-items-center rounded-full border-2 border-dashed border-muted ${i < 3 ? 'bg-paper-deep' : ''}`}>
        {i < 3 ? <Icon name="paw" className="h-6 w-6 text-primary" /> : null}
      </span>)}
    </div>
    <PawStamp className="absolute -right-2 -bottom-8 h-20 w-20 rotate-12 sm:-right-6" label="Daycare" />
  </div>;
}
function PassList({ passes }: { passes: readonly DaycarePass[] }) {
  return <div className="stitched raised rounded-2xl border-2 border-ink p-7 sm:p-9">
    <h3 className="font-display text-2xl font-bold">Daycare passes</h3>
    <ul className="mt-5 grid gap-5">
      {passes.map(pass => <li key={pass.id}>
        <p className="flex items-baseline gap-3">
          <span className="font-semibold">{pass.name}</span>
          <span className="flex-1 border-b-2 border-dotted border-line" aria-hidden="true" />
          <span className="font-display text-xl font-bold whitespace-nowrap">{pass.priceUsd === 0 ? 'Free' : usd(pass.priceUsd)}</span>
        </p>
        <p className="text-[.95rem] text-muted"><span className="font-semibold">{pass.unit.charAt(0).toUpperCase() + pass.unit.slice(1)}.</span> {pass.note}</p>
      </li>)}
    </ul>
  </div>;
}
export const Daycare = Object.assign(DaycareSection, { Heading: DaycareHeading, Text: DaycareText, Hours: DaycareHoursLine });

/* ------------------------------------------------- Room service extras */

function ExtrasSection({ children, extras }: ContentProps & { extras: readonly Extra[] }) {
  const forLabel = { dog: 'Dogs', cat: 'Cats', all: 'Dogs and cats' } as const;
  return <section className="wrap mt-24" aria-labelledby="extras">
    <div className="mx-auto max-w-2xl rotate-[.6deg] rounded-sm border-2 border-ink bg-surface px-7 py-10 text-center shadow-[var(--card-shadow)] outline-2 outline-offset-[-14px] outline-brass sm:px-14">
      {children}
      <ul className="mt-8 grid gap-5 text-left">
        {extras.map(extra => <li key={extra.id}>
          <p className="flex items-baseline gap-3">
            <span className="font-display text-[1.15rem]">{extra.name}</span>
            <span className="flex-1 border-b-2 border-dotted border-line" aria-hidden="true" />
            <span className="font-semibold whitespace-nowrap">{usd(extra.priceUsd)}</span>
          </p>
          <p className="text-[.95rem] text-muted">{extra.note}. <span className="whitespace-nowrap">{forLabel[extra.appliesTo]}.</span></p>
        </li>)}
      </ul>
    </div>
  </section>;
}
function ExtrasHeading({ children }: ContentProps) {
  return <h2 id="extras" className="text-[clamp(1.9rem,3.6vw,2.6rem)]">{children}</h2>;
}
function ExtrasText({ children }: ContentProps) {
  return <p className="mt-2 text-muted">{children}</p>;
}
export const Extras = Object.assign(ExtrasSection, { Heading: ExtrasHeading, Text: ExtrasText });
