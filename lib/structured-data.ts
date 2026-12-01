import { business, headline } from '../content/business.ts';
import { daycarePasses } from '../content/daycare.ts';
import { suites } from '../content/suites.ts';
import { ogImage } from './metadata.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/**
 * schema.org LocalBusiness (there is no closer type for pet boarding), derived from
 * content/business.ts, content/suites.ts and content/daycare.ts. Offers describe prices only;
 * every stay is still an enquiry.
 */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address } = business;
  const open = business.frontDesk.filter(entry => entry.opens && entry.closes);
  return {
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    name: business.name, description: site.description || business.introduction, slogan: headline, email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url, image: ogImage.url } : {}),
    ...(address ? { address: {
      '@type': 'PostalAddress', streetAddress: address.street, addressLocality: address.locality,
      ...(address.region ? { addressRegion: address.region } : {}),
      ...(address.postcode ? { postalCode: address.postcode } : {}),
      addressCountry: address.countryCode,
    } } : {}),
    ...(open.length ? { openingHoursSpecification: open.map(entry => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${entry.day}`, opens: entry.opens, closes: entry.closes,
    })) } : {}),
    priceRange: '$$',
    currenciesAccepted: 'USD',
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Suites and daycare',
      itemListElement: [
        ...suites.filter(suite => suite.availability !== 'closed').map(suite => ({
          '@type': 'Offer', name: `${suite.name} (${suite.species === 'dog' ? 'dogs' : 'cats'})`, description: suite.bestFor,
          price: suite.nightlyUsd, priceCurrency: 'USD', unitText: 'per night',
          ...(url ? { url: absoluteUrl(`/suites/#${suite.id}`) } : {}),
        })),
        ...daycarePasses.map(pass => ({
          '@type': 'Offer', name: `Daycare: ${pass.name}`, description: pass.note,
          price: pass.priceUsd, priceCurrency: 'USD', unitText: pass.unit,
        })),
      ],
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
