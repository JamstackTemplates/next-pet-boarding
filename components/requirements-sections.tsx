import type { ReactNode } from 'react';
import type { HouseRule, PackingItem, Vaccination } from '../content/requirements';
import type { Species } from '../content/suites';
import { webcam } from '../content/webcam';
import { site } from '../lib/site';
import { timeZoneLabel } from '../lib/time-zone';
import { Icon } from './art/icons';
import { YardCamWindow } from './art/yard-cam-window';
import { DeskBell, PawStamp } from './art/vignettes';
import { HoursPlaque } from './home-sections';
import { SectionHeading } from './ui';

type ContentProps = { children: ReactNode };

/* -------------------------------------------------- Vaccination cards */

function VaccinesSection({ children, vaccinations }: ContentProps & { vaccinations: readonly Vaccination[] }) {
  return <section className="wrap pt-16" aria-labelledby="vaccines">
    <div className="max-w-3xl">{children}</div>
    <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-6">
      <VetCard species="dog" title="Dogs" vaccinations={vaccinations} tilt="md:rotate-[-2deg] md:translate-y-2" />
      <VetCard species="cat" title="Cats" vaccinations={vaccinations} tilt="md:rotate-[2deg]" />
    </div>
  </section>;
}
function VetCard({ species, title, vaccinations, tilt }: { species: Species; title: string; vaccinations: readonly Vaccination[]; tilt: string }) {
  const list = vaccinations.filter(vaccine => vaccine.species === species);
  return <article className={`ledger relative rounded-md border-2 border-ink pt-6 pr-6 pb-8 pl-[4.4rem] shadow-[var(--card-shadow)] ${tilt}`} aria-labelledby={`vet-${species}`}>
    <div className="flex items-start justify-between gap-4">
      <h3 id={`vet-${species}`} className="font-display text-[2rem] leading-[2.25rem] font-bold">{title}</h3>
      <PawStamp className="h-20 w-20 shrink-0 -rotate-12" label={`${title} card`} />
    </div>
    <ul className="mt-2 grid">
      {list.map(vaccine => <li key={vaccine.id} className="grid grid-cols-[1fr_auto] items-start gap-x-4 border-b border-dashed border-line py-3 last:border-0">
        <div>
          <p className="font-semibold">{vaccine.name}</p>
          <p className="text-[.95rem] text-muted">{vaccine.timing}</p>
        </div>
        <p className={`mt-0.5 -rotate-3 rounded-sm border-2 px-2 py-0.5 text-[.8rem] font-bold whitespace-nowrap ${vaccine.required ? 'border-primary text-link' : 'border-dashed border-muted text-muted'}`}>
          {vaccine.required ? 'Required' : 'Recommended'}
        </p>
      </li>)}
    </ul>
  </article>;
}
function VaccinesHeading({ children }: ContentProps) {
  return <SectionHeading id="vaccines">{children}</SectionHeading>;
}
function VaccinesText({ children }: ContentProps) {
  return <p className="mt-3 max-w-(--measure) text-muted">{children}</p>;
}
export const Vaccines = Object.assign(VaccinesSection, { Heading: VaccinesHeading, Text: VaccinesText });

/* ------------------------------------------------- House rules sampler */

function RulesSection({ children, rules }: ContentProps & { rules: readonly HouseRule[] }) {
  return <section className="wrap mt-24" aria-labelledby="house-rules">
    {/* Cross-stitch sampler: a stitched border of little x marks in a wooden frame */}
    <div className="mx-auto max-w-3xl rounded-md border-[10px] border-wood p-2 shadow-[var(--card-shadow)]">
      <div className="relative bg-surface px-6 py-10 sm:px-12"
        style={{ backgroundImage: 'radial-gradient(var(--line) 1px, transparent 1.2px)', backgroundSize: '9px 9px' }}>
        <div className="pointer-events-none absolute inset-3 border-[3px] border-dotted border-primary opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-5 border-2 border-dashed border-quilt opacity-60" aria-hidden="true" />
        <div className="relative text-center">{children}</div>
        <ol className="relative mt-8 grid gap-4">
          {rules.map((rule, index) => <li key={rule.id} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 rounded-md bg-surface/80 px-2">
            <span className="font-display text-2xl font-bold text-primary">{index + 1}</span>
            <span className="text-[1.05rem]">{rule.text}</span>
          </li>)}
        </ol>
      </div>
    </div>
  </section>;
}
function RulesHeading({ children }: ContentProps) {
  return <h2 id="house-rules" className="text-[clamp(1.9rem,3.6vw,2.6rem)]">{children}</h2>;
}
export const HouseRules = Object.assign(RulesSection, { Heading: RulesHeading });

/* ---------------------------------------------------- Packing luggage tag */

function PackingSection({ children, items }: ContentProps & { items: readonly PackingItem[] }) {
  return <section className="wrap mt-24 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]" aria-labelledby="packing">
    <div>{children}</div>
    <div className="relative mx-auto w-full max-w-lg rotate-[2deg]">
      {/* String through the tag's hole */}
      <svg className="art absolute -top-14 left-10 h-24 w-24" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M30 96C10 60 60 40 40 4M30 96c20-30 50-20 66-40" fill="none" stroke="var(--muted)" strokeWidth={3} strokeLinecap="round" />
      </svg>
      <div className="relative bg-[#E7D2A6] px-8 pt-16 pb-10 text-[#3A2A22] shadow-[var(--card-shadow)] [clip-path:polygon(0_2.5rem,2.5rem_0,100%_0,100%_100%,0_100%)] dark:bg-[#CDB58A] sm:px-12">
        <span className="absolute top-6 left-12 h-5 w-5 rounded-full border-[3px] border-[#9A7A48] bg-paper" aria-hidden="true" />
        <p className="font-display text-[1.6rem] font-bold">Packing list</p>
        <ul className="mt-4 grid gap-3">
          {items.map(item => <li key={item.id} className="grid grid-cols-[1.75rem_1fr] items-start gap-2 border-b border-[#3A2A22]/25 pb-3 last:border-0">
            <span className="mt-1 inline-block h-5 w-5 rounded-sm border-2 border-[#3A2A22]" aria-hidden="true" />
            <span><span className="font-semibold">{item.label}.</span> {item.note}.</span>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}
function PackingHeading({ children }: ContentProps) {
  return <SectionHeading id="packing">{children}</SectionHeading>;
}
function PackingText({ children }: ContentProps) {
  return <p className="mt-3 max-w-(--measure) text-muted">{children}</p>;
}
export const Packing = Object.assign(PackingSection, { Heading: PackingHeading, Text: PackingText });

/* ----------------------------------------------------- Check-in, check-out */

function CheckInSection({ children }: ContentProps) {
  return <section className="mt-24 bg-paper-deep py-20" aria-labelledby="check-in">
    <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
      <div>
        <DeskBell className="w-40" />
        {children}
      </div>
      <HoursPlaque title="Drop-off and pick-up" />
    </div>
  </section>;
}
function CheckInHeading({ children }: ContentProps) {
  return <SectionHeading id="check-in" className="mt-6">{children}</SectionHeading>;
}
function CheckInText({ children }: ContentProps) {
  return <p className="mt-3 max-w-(--measure) text-muted">{children}</p>;
}
export const CheckIn = Object.assign(CheckInSection, { Heading: CheckInHeading, Text: CheckInText });

/* ---------------------------------------------------------- Yard cam policy */

function CamPolicySection({ children }: ContentProps) {
  const zone = timeZoneLabel(site.timeZone);
  return <section className="wrap mt-24 grid items-center gap-10 md:grid-cols-[minmax(0,20rem)_1fr]" aria-labelledby="cam-policy">
    <YardCamWindow className="w-full max-w-xs rotate-2" />
    <div>
      {children}
      <p className="mt-4 font-semibold">{webcam.available
        ? <>It points at {webcam.where} and runs {webcam.hoursSummary}{zone ? `, ${zone}` : ''}.</>
        : 'The yard cam is resting for now.'}</p>
      <ul className="mt-4 grid gap-2.5">
        {webcam.notes.map(note => <li key={note} className="flex gap-3 text-muted"><Icon name="camera" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{note}</li>)}
      </ul>
    </div>
  </section>;
}
function CamPolicyHeading({ children }: ContentProps) {
  return <SectionHeading id="cam-policy" size="md">{children}</SectionHeading>;
}
export const CamPolicy = Object.assign(CamPolicySection, { Heading: CamPolicyHeading });

/** Disclaimer under the requirements. */
export function SmallPrint({ children }: ContentProps) {
  return <aside className="wrap mt-16" aria-label="About these requirements">
    <p className="mx-auto max-w-3xl border-t-2 border-dashed border-line pt-5 text-center text-[.95rem] text-muted">{children}</p>
  </aside>;
}
