import type { ReactNode } from 'react';
import { availabilityLabel, speciesLabel, type Suite } from '../../content/suites';
import { usd } from '../../lib/content';
import { SiteLink } from '../site-link';

/** Celluloid fob silhouette: brass ring, link and a teardrop tag with an engraved inner rim. */
const TAG = 'M80 58C124 58 148 82 148 122L148 166C148 218 108 258 80 278C52 258 12 218 12 166L12 122C12 82 36 58 80 58Z';

export function FobShape({ colour, className = '' }: { colour: Suite['fob']; className?: string }) {
  return <svg viewBox="0 0 160 284" className={className} aria-hidden="true" focusable="false">
    <circle cx={80} cy={22} r={17} fill="none" stroke="var(--brass)" strokeWidth={5} />
    <circle cx={80} cy={22} r={17} fill="none" stroke="var(--brass-light)" strokeWidth={1.5} strokeDasharray="10 40" />
    <ellipse cx={80} cy={48} rx={5} ry={10} fill="none" stroke="var(--brass)" strokeWidth={4} />
    <path d={TAG} fill={`var(--fob-${colour})`} stroke="var(--brass)" strokeWidth={4} />
    <path d={TAG} transform="translate(8 17) scale(.9)" fill="none" stroke="var(--fob-ink)" strokeOpacity={0.35} strokeWidth={1.5} />
    <circle cx={80} cy={70} r={5.5} fill="var(--paper)" stroke="var(--brass)" strokeWidth={2.5} />
    <path d="M30 120c4-28 22-44 46-48" fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={6} strokeLinecap="round" />
  </svg>;
}

/** Brass cup hook screwed into the rail. */
export function RailHook({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 24 34" className={className} aria-hidden="true" focusable="false">
    <circle cx={12} cy={6} r={5} fill="var(--brass)" stroke="var(--silhouette)" strokeWidth={1.5} />
    <path d="M12 10v12c0 6 -7 6 -7 1" fill="none" stroke="var(--brass)" strokeWidth={3.5} strokeLinecap="round" />
  </svg>;
}

/**
 * A suite as a hotel key fob. The whole fob links to the suite's details; a closed suite hangs
 * turned with a paper "Resting this season" tag, so the state reads in text as well as shape.
 */
export function KeyFob({ suite, href, headingLevel = 3 }: { suite: Suite; href?: string; headingLevel?: 2 | 3 }) {
  const closed = suite.availability === 'closed';
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const name: ReactNode = href
    ? <SiteLink href={href} className="no-underline after:absolute after:inset-0 after:content-['']">{suite.name}</SiteLink>
    : suite.name;
  return <article className="fob relative w-40 shrink-0" data-closed={closed} data-species={suite.species}>
    <FobShape colour={suite.fob} className="absolute inset-x-0 top-0 h-[17.75rem] w-40 drop-shadow-[0_8px_8px_rgba(0,0,0,.25)]" />
    <div className="relative flex h-[17.75rem] flex-col items-center px-5 pt-[4.85rem] text-center text-fob-ink">
      <p className="font-display text-[3.1rem] leading-none font-bold" aria-hidden="true">{suite.number}</p>
      <Heading className="mt-1.5 font-display text-[1rem] leading-[1.1] font-bold">
        <span className="sr-only">Suite {suite.number}: </span>{name}
      </Heading>
      <p className="mt-1 text-[.78rem] leading-tight opacity-90">For {speciesLabel[suite.species].many.toLowerCase()}, {suite.sizeFeet.split(',')[0]}</p>
      <p className="mt-2 text-[.95rem] font-bold">{usd(suite.nightlyUsd)} <span className="font-normal">a night</span></p>
      {closed ? null : <p className="mt-1 text-[.72rem] leading-tight font-semibold opacity-95">{availabilityLabel[suite.availability]}</p>}
    </div>
    {closed ? <p className="absolute top-[16.6rem] left-1/2 -translate-x-1/2 rotate-[-9deg] border border-ink/40 bg-paper-deep px-2.5 py-1 text-[.75rem] font-semibold whitespace-nowrap text-ink shadow">{availabilityLabel[suite.availability]}</p> : null}
  </article>;
}

/** Wooden rail with a brass hook above each fob. Scrolls sideways on narrow screens. */
export function KeyRack({ suites, linkFor, label, id }: {
  suites: readonly Suite[];
  linkFor?: (suite: Suite) => string;
  label: string;
  id?: string;
}) {
  return <div className="relative" id={id}>
    <div className="wood absolute inset-x-0 top-0 h-7 rounded-md" aria-hidden="true" />
    <ul aria-label={label} className="rack-scroll relative flex gap-5 overflow-x-auto px-4 pt-3 pb-8 sm:gap-7 lg:justify-center lg:overflow-visible">
      {suites.map(suite => <li key={suite.id} data-species={suite.species} className="flex shrink-0 flex-col items-center">
        <RailHook className="relative z-10 h-8 w-6" />
        <div className="-mt-3">
          <KeyFob suite={suite} href={linkFor?.(suite)} />
        </div>
      </li>)}
    </ul>
  </div>;
}
