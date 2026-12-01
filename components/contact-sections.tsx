import type { ReactNode } from 'react';
import { business, formatAddress, mapAddress, telHref } from '../content/business';
import { mapDirectionsUrl } from '../lib/maps';
import { site } from '../lib/site';
import { Icon } from './art/icons';
import { QuiltDivider } from './art/quilt';
import { DeskBell, Ribbon } from './art/vignettes';
import { CopyEmail } from './copy-email';
import { HoursPlaque } from './home-sections';
import { JamstacksSupportForm } from './jamstacks-support-form';

type ContentProps = { children: ReactNode };

/** The front desk: the register (what to include) on the left, the enquiry form on the right. */
function DeskSection({ children }: ContentProps) {
  return <section className="wrap pt-14" aria-label="Enquiry">
    <div className="overflow-hidden rounded-[1.5rem] border-2 border-ink bg-wood p-2.5 shadow-[var(--card-shadow)]">
      <QuiltDivider className="h-4 w-full rounded-t-[1rem]" count={40} seed={5} />
      <div className="grid bg-paper lg:grid-cols-[0.9fr_1.1fr]">{children}</div>
      <QuiltDivider className="h-4 w-full rounded-b-[1rem]" count={40} seed={1} />
    </div>
  </section>;
}

/** Register page listing what to put in the message (from content/business.ts). */
function DeskRegister({ children }: ContentProps) {
  return <div className="ledger relative border-b-2 border-line py-9 pr-10 pl-[4.4rem] lg:border-r-2 lg:border-b-0 lg:shadow-[inset_-18px_0_24px_-22px_rgba(0,0,0,.45)]">
    <Ribbon className="absolute -top-1 right-3 h-24 w-5" />
    {children}
    <ol className="mt-[2.25rem] grid">
      {business.enquiries.usefulToInclude.map(tip => <li key={tip} className="flex min-h-[2.25rem] items-center font-hand text-[1.75rem] leading-none text-pen">{tip}</li>)}
    </ol>
  </div>;
}
function RegisterHeading({ children }: ContentProps) {
  return <h2 className="font-display text-[1.6rem] leading-[2.25rem] font-bold">{children}</h2>;
}
function RegisterText({ children }: ContentProps) {
  return <p className="text-muted leading-[2.25rem]">{children}</p>;
}

/** Hosted Jamstacks form when a site ID is configured, otherwise the visible email fallback. */
function DeskForm({ children, fallback }: ContentProps & { fallback: ReactNode }) {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <div className="px-6 py-9 sm:px-10">
    {children}
    <div className="mt-6">
      {hosted
        ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} />
        : <div className="stitched raised rounded-xl border-2 border-ink p-6">
          <div className="flex items-start gap-4">
            <DeskBell className="w-20 shrink-0" />
            <div>{fallback}</div>
          </div>
        </div>}
    </div>
    <EmailLine />
  </div>;
}
function FormHeading({ children }: ContentProps) {
  return <h2 className="text-[clamp(1.8rem,3vw,2.3rem)]">{children}</h2>;
}
function FormText({ children }: ContentProps) {
  return <p className="mt-2 text-muted">{children}</p>;
}
function FallbackHeading({ children }: ContentProps) {
  return <h3 className="font-display text-xl font-bold">{children}</h3>;
}
function FallbackText({ children }: ContentProps) {
  return <p className="mt-2 text-muted">{children}</p>;
}
/** The public email, always visible, with a copy button in the browser. */
function EmailLine() {
  return <div className="mt-7 border-t-2 border-dashed border-line pt-5">
    <p className="text-[.95rem] text-muted">Or write to us directly</p>
    <p className="mt-1 flex items-center gap-2"><Icon name="envelope" className="h-5 w-5 shrink-0 text-primary" /><a className="text-link text-[1.1rem] break-all" href={`mailto:${business.email}`}>{business.email}</a></p>
    <div className="mt-3 flex flex-wrap items-center gap-3"><CopyEmail email={business.email} /></div>
  </div>;
}
export const FrontDesk = Object.assign(DeskSection, {
  Register: DeskRegister, RegisterHeading, RegisterText,
  Form: DeskForm, FormHeading, FormText, FallbackHeading, FallbackText,
});

/** Phone, address and hours under the desk. */
function DetailsSection({ children }: ContentProps) {
  const hasContactDetails = Boolean(business.phone || business.address);
  const hasHours = business.frontDesk.length > 0;
  if (!hasContactDetails && !hasHours) return null;

  return <section className={hasContactDetails && hasHours ? "wrap mt-16 grid items-start gap-12 lg:grid-cols-2" : "wrap mt-16"} aria-labelledby="visit-details">
    <div className={hasContactDetails ? undefined : "mb-6"}>
      {children}
      {hasContactDetails && <ul className="mt-6 grid gap-4 text-[1.08rem]">
        {business.phone ? <li className="flex gap-3"><Icon name="phone" className="mt-0.5 h-6 w-6 shrink-0 text-primary" /><a className="font-semibold" href={telHref()}>{business.phone}</a></li> : null}
        {business.address && <li className="flex gap-3"><Icon name="pin" className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
          <span className="wrap-anywhere"><span className="block font-semibold">{formatAddress(business.address)}</span>
            {business.directions && <span className="block text-muted">{business.directions}</span>}
            <a className="text-link" href={mapDirectionsUrl(mapAddress)}>Get directions in Google Maps</a></span>
        </li>}
      </ul>}
    </div>
    <HoursPlaque />
  </section>;
}
function DetailsHeading({ children }: ContentProps) {
  return <h2 id="visit-details" className="text-[clamp(1.8rem,3.2vw,2.4rem)]">{children}</h2>;
}
export const VisitDetails = Object.assign(DetailsSection, { Heading: DetailsHeading });
