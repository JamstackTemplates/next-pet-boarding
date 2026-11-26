import '@fontsource/corben/latin-400.css';
import '@fontsource/corben/latin-700.css';
import '@fontsource-variable/kumbh-sans';
import '@fontsource/nanum-pen-script/latin-400.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { business } from '../content/business';
import { siteContent } from '../lib/content';
import { assertValidContent } from '../lib/content-checks';
import { ogImage } from '../lib/metadata';
import { site } from '../lib/site';
import './tailwind.input.css';

// Fail the build with item-specific messages if content/ has a mistake.
assertValidContent(siteContent);

const description = site.description || business.introduction;

export const metadata: Metadata = {
  title: { default: `${business.name} · Boarding & daycare in Boulder`, template: `%s — ${business.name}` },
  description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: { type: 'website', siteName: business.name, locale: 'en_US', title: business.name, description, images: [ogImage] },
  twitter: { card: 'summary_large_image', title: business.name, description, images: [ogImage.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBF3E4' },
    { media: '(prefers-color-scheme: dark)', color: '#1E1613' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-US" suppressHydrationWarning>
    <head><ThemeScript /></head>
    <body><ThemeProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter />
    </ThemeProvider></body>
  </html>;
}
