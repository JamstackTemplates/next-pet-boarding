import { business, formatAddress, telHref } from '../content/business';
import { clockLabel } from '../lib/status';
import { FobShape, RailHook } from './art/key-fob';
import { PorchLight } from './art/vignettes';
import { DeskStatus } from './live-status';
import { SiteLink } from './site-link';

const FOOTER_FOBS = [
  { href: '/suites/', label: 'Suites & daycare', colour: 'raspberry' as const },
  { href: '/day/', label: 'A day here', colour: 'quilt' as const },
  { href: '/requirements/', label: 'Before you stay', colour: 'cocoa' as const },
];

/** "Mon–Fri 7 am–6:30 pm" style summary, grouping consecutive days with the same hours. */
function hoursSummary() {
  const rows: { from: string; to: string; text: string }[] = [];
  for (const entry of business.frontDesk) {
    const { day } = entry;
    const text = entry.opens && entry.closes ? `${clockLabel(entry.opens)}–${clockLabel(entry.closes)}` : 'Closed';
    const last = rows.at(-1);
    if (last && last.text === text) last.to = day; else rows.push({ from: day, to: day, text });
  }
  return rows.map(row => ({ days: row.from === row.to ? row.from : `${row.from.slice(0, 3)}–${row.to.slice(0, 3)}`, text: row.text }));
}

export function SiteFooter() {
  return <footer className="relative mt-24 bg-night text-night-ink">
    <div className="wood h-6" aria-hidden="true" />
    <nav aria-label="Footer" className="wrap -mt-1">
      <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:justify-start sm:pl-10">
        {FOOTER_FOBS.map(item => <li key={item.href} className="flex flex-col items-center">
          <RailHook className="h-7 w-5" />
          <SiteLink href={item.href} className="fob group relative -mt-2.5 block w-[6.5rem] no-underline hover:no-underline">
            <FobShape colour={item.colour} className="h-[11.5rem] w-[6.5rem]" />
            <span className="absolute inset-x-3 top-[4.6rem] text-center font-display text-[.92rem] leading-tight font-bold text-fob-ink group-hover:underline">{item.label}</span>
          </SiteLink>
        </li>)}
      </ul>
    </nav>
    <div className={business.frontDesk.length ? "wrap grid gap-10 pt-10 pb-10 md:grid-cols-[1.3fr_1fr_1fr]" : "wrap grid gap-10 pt-10 pb-10 md:grid-cols-[1.3fr_1fr]"}>
      <div className="flex gap-4">
        <PorchLight className="-mt-2 h-24 w-16 shrink-0" />
        <div>
          <p className="font-display text-2xl font-bold wrap-anywhere">{business.name}</p>
          <p className="mt-2 max-w-sm text-night-muted">{business.address ? `Homely boarding and daycare for dogs and cats in ${business.address.locality}.` : 'Homely boarding and daycare for dogs and cats.'}</p>
          <SiteLink href="/contact/" className="button mt-5">Enquire about a stay</SiteLink>
        </div>
      </div>
      <address className="not-italic">
        <h2 className="font-display text-lg">{business.address ? 'Visit' : 'Contact'}</h2>
        {business.address && <p className="mt-2 text-night-muted wrap-anywhere">{formatAddress(business.address)}</p>}
        {business.phone ? <p className="mt-3"><a href={telHref()} className="font-semibold">{business.phone}</a></p> : null}
        <p className="mt-1"><a href={`mailto:${business.email}`} className="font-semibold break-all underline">{business.email}</a></p>
      </address>
      {business.frontDesk.length > 0 && <div>
        <h2 className="font-display text-lg">Front desk</h2>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-night-muted">
          {hoursSummary().map(row => <div key={row.days} className="contents"><dt>{row.days}</dt><dd className="m-0 tabular-nums">{row.text}</dd></div>)}
        </dl>
        <DeskStatus hours={business.frontDesk} className="mt-3 text-[.95rem] font-semibold" />
        <p className="mt-1 text-[.95rem] text-night-muted">{business.aroundTheClock}</p>
      </div>}
    </div>
    <div className="border-t border-white/10">
      <div className="wrap flex flex-wrap justify-between gap-4 py-5 text-[.85rem] text-night-muted">
        <p>A sample website for the Jamstacks gallery. Names, prices and details are fictitious.</p>
        <p>Made with <a className="underline" href="https://jamstacks.net">jamstacks.net</a></p>
      </div>
    </div>
  </footer>;
}
