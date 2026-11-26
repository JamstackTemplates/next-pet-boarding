// Shared business details for Whiskers & Wags Pet Resort, a fictitious sample for the Jamstacks gallery.
// Edit values here once; pages, footer, metadata and structured data all read from this file.
import type { OpeningHours } from '../lib/hours.ts';

export interface Address {
  street: string;
  locality: string;
  /** State or region code, e.g. CO. */
  region: string;
  postcode: string;
  /** ISO 3166-1 alpha-2 country code. */
  countryCode: string;
}

export interface Business {
  /** Public display name; also update site.config.json's name when renaming. */
  name: string;
  /** Short name for tight spaces such as the mobile header. */
  shortName: string;
  /** One-line summary used in metadata and the footer. */
  tagline: string;
  /** Plain-text introduction used by metadata and structured data. */
  introduction: string;
  /** Public contact address, never a private notification destination. */
  email: string;
  /** Public number as visitors should read it; blank hides it. */
  phone: string;
  address: Address;
  /** How to find the house from a public landmark. */
  directions: string;
  /**
   * Front desk hours: drop-off, pick-up and phone. Seven records, same-day intervals only,
   * in site.config.json's timeZone. Pets are cared for around the clock regardless.
   */
  frontDesk: OpeningHours[];
  /** Short note shown wherever front desk status appears. */
  aroundTheClock: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  name: 'Whiskers & Wags Pet Resort',
  shortName: 'Whiskers & Wags',
  tagline: 'Homely boarding and daycare for dogs and cats in Boulder, Colorado.',
  introduction: 'A small, family-run guesthouse for dogs and cats ten minutes from Chautauqua Park: cosy suites, unhurried walks, a gentle daily routine and a daycare yard cam.',
  email: 'hello@next-pet-boarding.jamstacks.net',
  phone: '(303) 555-0182',
  address: {
    street: '2740 Lee Hill Drive',
    locality: 'Boulder',
    region: 'CO',
    postcode: '80302',
    countryCode: 'US',
  },
  directions: 'Ten minutes north-west of Chautauqua Park and the Flatirons. Follow Broadway north, turn left onto Lee Hill Drive and look for the painted sign on the porch.',
  frontDesk: [
    { day: 'Monday', opens: '07:00', closes: '18:30' },
    { day: 'Tuesday', opens: '07:00', closes: '18:30' },
    { day: 'Wednesday', opens: '07:00', closes: '18:30' },
    { day: 'Thursday', opens: '07:00', closes: '18:30' },
    { day: 'Friday', opens: '07:00', closes: '18:30' },
    { day: 'Saturday', opens: '08:00', closes: '16:00' },
    { day: 'Sunday', opens: '15:00', closes: '18:00' },
  ],
  aroundTheClock: 'Pets are looked after around the clock.',
  enquiries: {
    title: 'Ask about a stay',
    introduction: 'Tell us your dates and a little about your pet. We’ll reply to let you know if those dates are free. Nothing is booked until we confirm by email.',
    usefulToInclude: [
      'Drop-off and pick-up dates',
      'Pet names, species, breed and age',
      'The suite or daycare pass you’re interested in',
      'Feeding routine and any medication',
      'Whether your dog has done a trial day with us',
    ],
  },
};

/** Single-line address for maps and the footer. */
export function formatAddress(address: Address = business.address): string {
  return `${address.street}, ${address.locality}, ${address.region} ${address.postcode}`;
}

/** tel: link target for a display phone number. */
export function telHref(phone: string = business.phone): string {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}
