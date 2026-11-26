import type { Metadata } from 'next';
import { business } from '../content/business.ts';
import { absoluteUrl, asset } from './paths.ts';
import { site } from './site.ts';

/** 1200×630 social image in public/og.png. */
export const ogImage = {
  url: site.url ? `${site.url}/og.png` : asset('/og.png'),
  width: 1200, height: 630,
  alt: `${business.name}: boarding and daycare for dogs and cats in Boulder, Colorado`,
};

/** Per-page title, description, canonical URL and social card (Next replaces, not merges, openGraph). */
export function pageMetadata(path: string, title: string | undefined, description: string): Metadata {
  const canonical = absoluteUrl(path);
  const socialTitle = title ? `${title} — ${business.name}` : business.name;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: 'website', siteName: business.name, locale: 'en_US', title: socialTitle, description,
      images: [ogImage], ...(canonical ? { url: canonical } : {}),
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [ogImage.url] },
  };
}
