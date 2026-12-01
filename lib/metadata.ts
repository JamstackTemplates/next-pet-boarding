import type { Metadata } from 'next';
import { business } from '../content/business.ts';
import { absoluteUrl, asset } from './paths.ts';
import { site } from './site.ts';

const socialImage = { path: "/og.png", width: 1200, height: 630 };
export const ogImage = {
  url: site.url ? `${site.url}${socialImage.path}` : asset(socialImage.path),
  width: socialImage.width,
  height: socialImage.height,
  alt: 'Watercolour illustration of the pet boarding guesthouse and porch',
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
      type: 'website', siteName: business.name, title: socialTitle, description,
      images: [ogImage], ...(canonical ? { url: canonical } : {}),
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [ogImage.url] },
  };
}
