import type { ReactNode } from 'react';
import { business, formatAddress, mapAddress } from '../content/business';
import { lowestDaycare } from '../content/daycare';
import type { GuestNote } from '../content/guestbook';
import type { ScheduleItem } from '../content/schedule';
import { lowestNightly, type Suite } from '../content/suites';
import { webcam } from '../content/webcam';
import { usd } from '../lib/content';
import { mapDirectionsUrl } from '../lib/maps';
import { asset } from '../lib/paths';
import { site } from '../lib/site';
import { clockLabel } from '../lib/status';
import { timeZoneLabel } from '../lib/time-zone';
import { Icon } from './art/icons';
import { KeyRack } from './art/key-fob';
import { FoldedQuilt, LeadOnPeg, QuiltDivider } from './art/quilt';
import { ClockFace, PawStamp } from './art/vignettes';
import { YardCamWindow } from './art/yard-cam-window';
import { DeskStatus, YardCamStatus } from './live-status';
import { SiteLink } from './site-link';
import { TimeZoneNote } from './time-zone-note';
import { MoreLink, PenNote, SectionHeading } from './ui';

type ContentProps = { children: ReactNode };

/* ---------------------------------------------------------------- Hero */

const HERO_ALT = 'Watercolour illustration of a guesthouse in the foothills, with a tabby cat in the lit upstairs window and a golden retriever asleep on a patchwork quilt on the porch bench';

function HeroSection({ children }: ContentProps) {
  return <section className="relative overflow-hidden" aria-labelledby="hero-heading">
    <div className="lg:wrap grid lg:min-h-[min(46rem,calc(100svh-5.5rem))] lg:grid-cols-[7fr_5fr]">
      {/* Art: first on mobile (cropped to the cottage and porch), bleeding off the right edge on desktop */}
      <div className="art relative order-first h-[17rem] sm:h-[24rem] lg:order-last lg:h-auto">
        <div className="absolute inset-0 lg:right-[calc((100vw-min(100vw-2.5rem,76rem))/-2)] lg:left-[-5rem] lg:[mask-image:linear-gradient(to_right,transparent,black_7rem)]">
          <img
            src={asset('/hero-light.jpg')}
            alt={HERO_ALT}
            width={1200}
            height={896}
            fetchPriority="high"
            className="hero-img-light h-full w-full object-cover object-[62%_center] lg:object-right"
          />
          <img
            src={asset('/hero-dark.jpg')}
            alt={HERO_ALT}
            width={1200}
            height={896}
            fetchPriority="high"
            className="hero-img-dark h-full w-full object-cover object-[62%_center] lg:object-right"
          />
        </div>
        <div className="absolute bottom-4 left-4 z-10 hidden max-w-[19rem] -rotate-2 rounded-lg border-2 border-ink bg-surface px-4 py-2.5 text-[.9rem] shadow-[var(--card-shadow)] sm:block lg:bottom-5 lg:left-4">
          {business.frontDesk.length > 0 && <DeskStatus hours={business.frontDesk} className="font-semibold" />}
          <p className="text-muted">{business.aroundTheClock}</p>
        </div>
      </div>
      <div className="wrap relative z-10 flex flex-col justify-center pt-6 pb-12 lg:w-auto lg:pt-12 lg:pr-10 lg:pb-20">
        {children}
      </div>
    </div>
  </section>;
}
function HeroHeading({ children }: ContentProps) {
  return <h1 id="hero-heading" className="max-w-[12ch] text-[clamp(2.55rem,7.4vw,5.6rem)] leading-[1.02] wrap-anywhere">{children}</h1>;
}
function HeroIntroduction({ children }: ContentProps) {
  return <p className="mt-4 max-w-[34rem] text-[clamp(1.04rem,1.7vw,1.28rem)] leading-[1.55] text-muted sm:mt-5">{children}</p>;
}
function HeroActions({ children }: ContentProps) {
  return <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">{children}</div>;
}
function HeroEnquire({ children }: ContentProps) {
  return <SiteLink href="/contact/" className="button w-full text-[1.05rem] sm:w-auto">{children}</SiteLink>;
}
function HeroSuites({ children }: ContentProps) {
  return <SiteLink href="/suites/" className="button button-quiet w-full sm:w-auto">{children}</SiteLink>;
}
/** Brass tag with the lowest nightly price, derived from content/suites.ts. */
function HeroFromPrice({ children }: ContentProps) {
  return <p className="relative mt-6 inline-flex w-fit rotate-[-3deg] items-center gap-2 rounded-r-lg border-2 border-ink bg-[var(--brass-light)] py-1.5 pr-4 pl-7 text-[.92rem] text-[#3A2A22] shadow-[3px_3px_0_var(--ink)] before:absolute before:top-1/2 before:left-2 before:h-2.5 before:w-2.5 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-[#3A2A22] before:bg-paper">
    <strong className="font-display text-[1.2rem] whitespace-nowrap">from {usd(lowestNightly())}</strong> <span>{children}</span>
  </p>;
}
export const Hero = Object.assign(HeroSection, {
  Heading: HeroHeading, Introduction: HeroIntroduction, Actions: HeroActions, Enquire: HeroEnquire, Suites: HeroSuites, FromPrice: HeroFromPrice,
});

/* ---------------------------------------------------------- Two ways to stay */

function TwoWaysSection({ children }: ContentProps) {
  return <section className="relative bg-paper-deep py-20" aria-labelledby="two-ways">
    <QuiltDivider className="absolute inset-x-0 top-0 h-4 w-full" count={48} seed={2} />
    <div className="wrap">{children}</div>
  </section>;
}
function TwoWaysHeading({ children }: ContentProps) {
  return <SectionHeading id="two-ways" className="max-w-[14ch]">{children}</SectionHeading>;
}
function TwoWaysObjects({ children }: ContentProps) {
  return <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-0">{children}</div>;
}
function Way({ children, art, price, href, tilt }: ContentProps & { art: ReactNode; price: string; href: string; tilt: 'left' | 'right' }) {
  return <article className={`grid items-center gap-6 sm:grid-cols-[minmax(0,15rem)_1fr] ${tilt === 'right' ? 'lg:mt-24 lg:-ml-6' : 'lg:pr-10'}`}>
    <div className={tilt === 'left' ? '-rotate-3' : 'rotate-3'}>{art}</div>
    <div>
      <p className="font-display text-[1.05rem] text-link">{price}</p>
      {children}
      <MoreLink href={href} className="mt-4">See suites and prices</MoreLink>
    </div>
  </article>;
}
function Overnight({ children }: ContentProps) {
  return <Way art={<FoldedQuilt className="w-full max-w-[17rem]" />} price={`from ${usd(lowestNightly())} a night`} href="/suites/" tilt="left">{children}</Way>;
}
function Daycare({ children }: ContentProps) {
  return <Way art={<LeadOnPeg className="w-full max-w-[14rem]" />} price={`from ${usd(lowestDaycare())} a day`} href="/suites/#daycare" tilt="right">{children}</Way>;
}
function WayTitle({ children }: ContentProps) {
  return <h3 className="mt-1 text-[clamp(1.7rem,3vw,2.3rem)] font-bold">{children}</h3>;
}
function WayText({ children }: ContentProps) {
  return <p className="mt-3 max-w-[30rem] text-muted">{children}</p>;
}
export const TwoWays = Object.assign(TwoWaysSection, {
  Heading: TwoWaysHeading, Objects: TwoWaysObjects, Overnight, Daycare, Title: WayTitle, Text: WayText,
});

/* ------------------------------------------------------------- Key rack */

function RackSection({ children, suites }: ContentProps & { suites: readonly Suite[] }) {
  return <section className="py-20" aria-labelledby="key-rack">
    <div className="wrap grid items-end gap-4 md:grid-cols-[1fr_auto]">{children}</div>
    <div className="wrap mt-10">
      <KeyRack suites={suites} label="Featured suites" linkFor={suite => `/suites/#${suite.id}`} />
    </div>
  </section>;
}
function RackHeading({ children }: ContentProps) {
  return <div><SectionHeading id="key-rack">{children}</SectionHeading></div>;
}
function RackIntro({ children }: ContentProps) {
  return <p className="max-w-[28rem] text-muted md:col-start-1">{children}</p>;
}
function RackMore({ children }: ContentProps) {
  return <MoreLink href="/suites/" className="md:col-start-2 md:row-start-1 md:self-end">{children}</MoreLink>;
}
export const RackPreview = Object.assign(RackSection, { Heading: RackHeading, Introduction: RackIntro, More: RackMore });

/* --------------------------------------------------------- A day here */

function DaySection({ children, items }: ContentProps & { items: readonly ScheduleItem[] }) {
  return <section className="relative overflow-hidden pt-16 pb-20" aria-labelledby="day-teaser">
    <div className="wrap">{children}</div>
    <div className="relative mt-10">
      {/* The clothesline */}
      <svg className="art absolute inset-x-0 top-3 h-10 w-full" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-10 4Q500 44 1010 4" fill="none" stroke="var(--muted)" strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="rack-scroll wrap relative flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-5 md:overflow-visible">
        {items.map((item, index) => <li key={item.id} className="flex w-[10.5rem] shrink-0 flex-col items-center text-center md:w-auto" style={{ marginTop: `${[0, 18, 26, 18, 0][index] ?? 0}px` }}>
          <ClockFace time={item.time} className={`h-28 w-24 ${index % 2 ? 'rotate-3' : '-rotate-2'}`} />
          <p className="mt-2 text-[.85rem] font-bold text-muted tabular-nums"><time dateTime={item.time}>{clockLabel(item.time)}</time></p>
          <p className="font-hand text-[1.85rem] text-pen">{item.title}</p>
        </li>)}
      </ol>
    </div>
  </section>;
}
function DayHeading({ children }: ContentProps) {
  return <SectionHeading id="day-teaser" size="md">{children}</SectionHeading>;
}
function DayIntro({ children }: ContentProps) {
  return <p className="mt-3 max-w-(--measure) text-muted">{children}</p>;
}
function DayMore({ children }: ContentProps) {
  return <MoreLink href="/day/" className="mt-4">{children}</MoreLink>;
}
export const DayTeaser = Object.assign(DaySection, { Heading: DayHeading, Introduction: DayIntro, More: DayMore });

/* ---------------------------------------------------- Before you stay */

function StepsSection({ children }: ContentProps) {
  return <section className="relative overflow-hidden border-y-2 border-ink bg-surface py-20" aria-labelledby="steps">
    {/* Vet card peeking in from the right edge */}
    <div className="art pointer-events-none absolute top-14 -right-24 hidden w-80 rotate-[8deg] lg:block" aria-hidden="true">
      <div className="ledger rounded-md border-2 border-ink p-6 pt-5 shadow-[var(--card-shadow)]">
        <p className="font-display text-lg font-bold">Vaccination record</p>
        <p className="pen mt-3">Biscuit, golden retriever</p>
        <p className="pen mt-3">Rabies: current</p>
        <p className="pen mt-3">DHPP: current</p>
        <p className="pen mt-3">Bordetella: May</p>
        <PawStamp className="absolute right-10 bottom-6 h-20 w-20 -rotate-12" label="Received" />
      </div>
    </div>
    <div className="wrap relative">{children}</div>
  </section>;
}
function StepsHeading({ children }: ContentProps) {
  return <SectionHeading id="steps" className="max-w-[16ch]">{children}</SectionHeading>;
}
function StepsList({ children }: ContentProps) {
  return <ol className="mt-10 grid max-w-3xl gap-8">{children}</ol>;
}
function Step({ children, number, title }: ContentProps & { number: number; title: ReactNode }) {
  return <li className="grid grid-cols-[4.5rem_1fr] items-start gap-5 sm:grid-cols-[6rem_1fr]">
    <span className="font-display text-[clamp(4rem,9vw,6.5rem)] leading-[.8] font-bold text-primary" aria-hidden="true">{number}</span>
    <div className="border-t-2 border-dashed border-line pt-3">
      <h3 className="text-[1.5rem] font-bold"><span className="sr-only">Step {number}: </span>{title}</h3>
      <p className="mt-1.5 text-muted">{children}</p>
    </div>
  </li>;
}
function StepsMore({ children }: ContentProps) {
  return <MoreLink href="/requirements/" className="mt-10">{children}</MoreLink>;
}
export const BeforeSteps = Object.assign(StepsSection, { Heading: StepsHeading, List: StepsList, Step, More: StepsMore });

/* ------------------------------------------------------------ Yard cam */

function CamSection({ children }: ContentProps) {
  return <section className="wallpaper bg-night py-20 text-night-ink" aria-labelledby="yard-cam">
    <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
      <YardCamStatus hours={webcam.hours} available={webcam.available} className="[&_[role=status]]:text-mustard">
        <YardCamWindow className="w-full max-w-[34rem] -rotate-1" />
      </YardCamStatus>
      <div>{children}</div>
    </div>
  </section>;
}
function CamHeading({ children }: ContentProps) {
  return <SectionHeading id="yard-cam" size="lg">{children}</SectionHeading>;
}
function CamText({ children }: ContentProps) {
  return <p className="mt-4 max-w-(--measure) text-night-muted">{children}</p>;
}
/** The neutral hours line and the privacy notes from content/webcam.ts. */
function CamNotes() {
  const zone = timeZoneLabel(site.timeZone);
  return <>
    <p className="mt-5 font-semibold">{webcam.available ? <>The yard cam runs {webcam.hoursSummary}{zone ? `, ${zone}` : ''}.</> : 'The yard cam is resting for now.'}</p>
    <ul className="mt-4 grid gap-2.5 text-night-muted">
      {webcam.notes.map(note => <li key={note} className="flex gap-3"><Icon name="camera" className="mt-0.5 h-5 w-5 shrink-0 text-mustard" />{note}</li>)}
    </ul>
  </>;
}
export const YardCam = Object.assign(CamSection, { Heading: CamHeading, Text: CamText, Notes: CamNotes });

/* ---------------------------------------------------------- Guest book */

function BookSection({ children, notes }: ContentProps & { notes: readonly GuestNote[] }) {
  const [first, ...rest] = notes;
  return <section className="wrap py-24" aria-labelledby="guest-book">
    <div className="mx-auto max-w-2xl text-center">{children}</div>
    <div className="relative mx-auto mt-12 grid max-w-5xl rounded-[.4rem] border-2 border-ink bg-[var(--wood-dark)] p-2.5 shadow-[var(--card-shadow)] md:grid-cols-2">
      <div className="ledger relative rounded-l-[.25rem] py-8 pr-7 pl-[4.4rem] md:shadow-[inset_-20px_0_24px_-22px_rgba(0,0,0,.5)] sm:pr-10">
        {first ? <GuestEntry note={first} tilt="-rotate-1" /> : null}
      </div>
      <div className="ledger relative grid gap-8 rounded-r-[.25rem] py-8 pr-7 pl-[4.4rem] md:shadow-[inset_20px_0_24px_-22px_rgba(0,0,0,.5)] sm:pr-10">
        {rest.map((note, index) => <GuestEntry key={note.id} note={note} tilt={index % 2 ? '-rotate-1' : 'rotate-1'} />)}
      </div>
    </div>
  </section>;
}
function GuestEntry({ note, tilt }: { note: GuestNote; tilt: string }) {
  return <figure className={`m-0 ${tilt}`}>
    <blockquote className="m-0 font-display text-[1.22rem] leading-[1.55]">“{note.quote}”</blockquote>
    <figcaption className="mt-3 flex items-center gap-2">
      <Icon name="paw" className="h-5 w-5 text-primary" />
      <span className="font-hand text-[1.75rem] text-pen">{note.signedAs}</span>
    </figcaption>
  </figure>;
}
function BookHeading({ children }: ContentProps) {
  return <SectionHeading id="guest-book" size="md">{children}</SectionHeading>;
}
function BookText({ children }: ContentProps) {
  return <p className="mt-3 text-muted">{children}</p>;
}
export const GuestBook = Object.assign(BookSection, { Heading: BookHeading, Text: BookText });

/* ------------------------------------------------------- Visit and hours */

function VisitSection({ children }: ContentProps) {
  return <section className={business.frontDesk.length ? "wrap grid items-start gap-12 pt-4 lg:grid-cols-2" : "wrap pt-4"} aria-labelledby="visit">
    <div>{children}</div>
    <HoursPlaque />
  </section>;
}
/** Front desk hours as a brass desk plaque. */
export function HoursPlaque({ title = 'Front desk hours' }: { title?: string }) {
  if (!business.frontDesk.length) return null;
  return <div className="relative rounded-[1.4rem] border-2 border-ink bg-[linear-gradient(145deg,var(--brass-light),var(--brass)_55%,var(--brass-light))] p-2.5 shadow-[var(--card-shadow)]">
    <div className="rounded-[1rem] border border-[#3A2A22]/40 bg-surface px-6 py-6 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-[1.45rem] font-bold">{title}</h3>
        <Icon name="bell" className="h-8 w-8 text-brass" />
      </div>
      <table className="mt-4 w-full border-collapse text-left">
        <caption className="sr-only">{title}, by day</caption>
        <tbody>
          {business.frontDesk.map(entry => (
            <tr key={entry.day} className="border-b border-dashed border-line last:border-0">
              <th scope="row" className="py-2 pr-4 font-semibold">{entry.day}</th>
              <td className="py-2 text-right tabular-nums">{entry.opens && entry.closes ? `${clockLabel(entry.opens)} to ${clockLabel(entry.closes)}` : 'Closed'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <TimeZoneNote />
      <DeskStatus hours={business.frontDesk} className="mt-3 font-semibold" />
      <p className="mt-1 text-[.95rem] text-muted">{business.aroundTheClock} Sunday is for pick-ups and returns only.</p>
    </div>
  </div>;
}
function VisitHeading({ children }: ContentProps) {
  return <SectionHeading id="visit" size="lg">{children}</SectionHeading>;
}
function VisitAddress() {
  if (!business.address) return null;
  return <address className="mt-6 not-italic">
    <p className="flex gap-3 text-[1.12rem] font-semibold"><Icon name="pin" className="mt-0.5 h-6 w-6 shrink-0 text-primary" /><span className="wrap-anywhere">{formatAddress(business.address)}</span></p>
    {business.directions && <p className="mt-3 max-w-(--measure) pl-9 text-muted">{business.directions}</p>}
    <p className="mt-4 pl-9"><a className="text-link" href={mapDirectionsUrl(mapAddress)}>Get directions in Google Maps</a></p>
  </address>;
}
function VisitAction({ children }: ContentProps) {
  return <SiteLink href="/contact/" className="button mt-8">{children}</SiteLink>;
}
export const Visit = Object.assign(VisitSection, { Heading: VisitHeading, Address: VisitAddress, Action: VisitAction });
