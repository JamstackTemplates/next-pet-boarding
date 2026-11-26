import type { ReactNode } from 'react';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode; className?: string };

/** Section heading (h2). Size steps keep the type scale consistent between sections. */
export function SectionHeading({ children, className = '', size = 'lg', id }: ContentProps & { size?: 'md' | 'lg' | 'xl'; id?: string }) {
  const sizes = { md: 'text-[clamp(1.8rem,3.2vw,2.4rem)]', lg: 'text-[clamp(2.2rem,4.4vw,3.4rem)]', xl: 'text-[clamp(2.6rem,6vw,4.4rem)]' };
  return <h2 id={id} className={`${sizes[size]} ${className}`}>{children}</h2>;
}

/** Handwritten note above a heading, like a pencilled label. Not a category eyebrow. */
export function PenNote({ children, className = '' }: ContentProps) {
  return <p className={`eyebrow-hand ${className}`}>{children}</p>;
}

export function Lede({ children, className = '' }: ContentProps) {
  return <p className={`max-w-(--measure) text-[1.12rem] text-muted ${className}`}>{children}</p>;
}

/** Text link to another page, with a small key glyph instead of an arrow. */
export function MoreLink({ href, children, className = '' }: ContentProps & { href: string }) {
  return <SiteLink href={href} className={`text-link inline-flex items-center gap-2 ${className}`}>
    {children}
    <svg viewBox="0 0 24 12" className="h-3 w-6" aria-hidden="true" focusable="false"><circle cx={5} cy={6} r={4} fill="none" stroke="currentColor" strokeWidth={2} /><path d="M9 6h13M18 6v4M21 6v3" stroke="currentColor" strokeWidth={2} fill="none" /></svg>
  </SiteLink>;
}

/** Closing call to action on a stitched brass-edged panel. */
function CallToActionSection({ children }: { children: ReactNode }) {
  return <section className="wrap mt-24">
    <div className="stitched raised relative overflow-hidden rounded-[1.75rem] border-2 border-ink px-6 py-12 text-center sm:px-12">
      {children}
    </div>
  </section>;
}
function CtaHeading({ children }: ContentProps) {
  return <h2 className="mx-auto max-w-[20ch] text-[clamp(2rem,4vw,3rem)]">{children}</h2>;
}
function CtaText({ children }: ContentProps) {
  return <p className="mx-auto mt-4 max-w-(--measure) text-[1.08rem] text-muted">{children}</p>;
}
function CtaAction({ children }: ContentProps) {
  return <SiteLink href="/contact/" className="button mt-7">{children}</SiteLink>;
}
export const CallToAction = Object.assign(CallToActionSection, { Heading: CtaHeading, Text: CtaText, Action: CtaAction });
