import type { Metadata } from 'next';
import { EmptyRoom } from '../components/art/vignettes';
import { FobShape } from '../components/art/key-fob';
import { SiteLink } from '../components/site-link';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

const KEYS = [
  { href: '/', label: 'Home', colour: 'raspberry' as const },
  { href: '/suites/', label: 'Suites & daycare', colour: 'quilt' as const },
  { href: '/contact/', label: 'Contact', colour: 'cocoa' as const },
];

export default function NotFound() {
  return <section className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_1fr]">
    <EmptyRoom className="w-full max-w-xl rounded-2xl border-2 border-ink" />
    <div>
      <p className="eyebrow-hand">Room 404</p>
      <h1 className="mt-2 text-[clamp(2.6rem,6vw,4.4rem)]">This room’s empty.</h1>
      <p className="mt-4 max-w-md text-[1.1rem] text-muted">
        The page you were looking for has checked out, or never checked in. Take a key from the hook and we’ll show you round.
      </p>
      <ul className="mt-8 flex flex-wrap gap-5">
        {KEYS.map(key => <li key={key.href}>
          <SiteLink href={key.href} className="fob group relative block w-28 no-underline hover:no-underline">
            <FobShape colour={key.colour} className="h-[12.5rem] w-28" />
            <span className="absolute inset-x-3 top-[5rem] text-center font-display text-[1rem] leading-tight font-bold text-fob-ink group-hover:underline">{key.label}</span>
          </SiteLink>
        </li>)}
      </ul>
    </div>
  </section>;
}
