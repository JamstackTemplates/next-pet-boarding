import { DarkModeToggle } from 'jamstacks';
import { business, telHref } from '../content/business';
import { Icon } from './art/icons';
import { FobShape } from './art/key-fob';
import { QuiltDivider } from './art/quilt';
import { MobileMenu } from './mobile-menu';
import { SiteLink } from './site-link';

/** Main navigation, in page order. Edit labels here. */
export const NAV = [
  { href: '/suites/', label: 'Suites & daycare' },
  { href: '/day/', label: 'A day here' },
  { href: '/requirements/', label: 'Before you stay' },
  { href: '/contact/', label: 'Contact' },
];

function Wordmark() {
  const resort = business.shortName !== business.name ? 'Pet Resort' : '';
  const subtitle = [resort, business.address?.locality].filter(Boolean).join(', ');
  return <SiteLink href="/" aria-label={business.name} className="group flex min-w-0 items-center gap-2.5 py-1 no-underline hover:no-underline">
    <FobShape colour="raspberry" className="h-11 w-auto shrink-0 -rotate-6 transition-transform group-hover:rotate-3" />
    <span className="flex min-w-0 flex-col leading-none wrap-anywhere">
      <span className="font-display text-[1.35rem] font-bold sm:text-[1.55rem]">{business.shortName}</span>
      {subtitle && <span className="pen mt-0.5 text-[1.15rem]">{subtitle}</span>}
    </span>
  </SiteLink>;
}

export function SiteHeader() {
  return <header className="relative z-20 bg-paper">
    <div className="wrap flex min-h-[5.25rem] items-center justify-between gap-4">
      <Wordmark />
      <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
        {NAV.map(item => <SiteLink key={item.href} href={item.href} markCurrent="page"
          className="rounded-full px-3 py-2 text-[.98rem] font-semibold no-underline hover:bg-paper-deep hover:no-underline aria-[current=page]:bg-paper-deep aria-[current=page]:shadow-[inset_0_-3px_0_var(--primary)]">
          {item.label}
        </SiteLink>)}
      </nav>
      <div className="flex shrink-0 items-center gap-3">
        {business.phone ? <a href={telHref()} className="hidden items-center gap-1.5 text-[.95rem] font-semibold no-underline xl:inline-flex">
          <Icon name="phone" className="h-4.5 w-4.5" />{business.phone}
        </a> : null}
        <SiteLink href="/contact/" className="button hidden min-h-11 py-2 text-[.95rem] sm:inline-flex">Enquire about a stay</SiteLink>
        <DarkModeToggle />
        <MobileMenu items={NAV} phone={business.phone} phoneHref={telHref()} />
      </div>
    </div>
    <QuiltDivider className="h-3 w-full" count={48} />
  </header>;
}
