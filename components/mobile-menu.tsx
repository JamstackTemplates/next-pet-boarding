'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { SiteLink } from './site-link';

/**
 * Small-screen menu. A native <details> element, so it opens without JavaScript; in the browser
 * it closes after navigation and with Escape.
 */
export function MobileMenu({ items, phone, phoneHref }: { items: { href: string; label: string }[]; phone: string; phoneHref: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);

  return <details ref={menu} className="site-menu group relative lg:hidden"
    onKeyDown={event => { if (event.key === 'Escape' && menu.current?.open) { menu.current.open = false; menu.current.querySelector('summary')?.focus(); } }}>
    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border-2 border-ink px-4 font-semibold [&::-webkit-details-marker]:hidden">
      <span aria-hidden="true" className="grid gap-1"><span className="block h-0.5 w-4 bg-current" /><span className="block h-0.5 w-4 bg-current" /><span className="block h-0.5 w-4 bg-current" /></span>
      Menu
    </summary>
    <nav aria-label="Main" className="stitched raised absolute right-0 mt-3 w-[min(19rem,calc(100vw-2.5rem))] rounded-xl p-5">
      <ul className="grid gap-1">
        {items.map(item => <li key={item.href}>
          <SiteLink href={item.href} markCurrent="page" className="block rounded-lg px-3 py-2.5 font-display text-lg no-underline hover:bg-paper-deep aria-[current=page]:text-link">{item.label}</SiteLink>
        </li>)}
      </ul>
      <SiteLink href="/contact/" className="button mt-4 w-full">Enquire about a stay</SiteLink>
      {phone ? <a href={phoneHref} className="mt-3 block text-center font-semibold">{phone}</a> : null}
    </nav>
  </details>;
}
