import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const headline: string = "A home from home for dogs and cats.";
export const introduction: string = "Warm suites, unhurried walks and a bedtime biscuit, ten minutes from Chautauqua Park. We look after a handful of guests at a time, so everyone is known by name.";
export const publicEmail: string = "hello@next-pet-boarding.jamstacks.net";
export const publicPhone: string = "+1 (303) 555-0182";
export const postalAddress: string = "2740 Lee Hill Drive\nBoulder\nCO\n80302\nUS";
export const deskHours: string = "Mo-Fr 07:00–18:30; Sa 08:00–16:00; Su 15:00–18:00";
const directions = "Ten minutes north-west of Chautauqua Park and the Flatirons. Follow Broadway north, turn left onto Lee Hill Drive and look for the painted sign on the porch.";

export interface Address {
  street: string;
  locality: string;
  region: string;
  postcode: string;
  /** ISO 3166-1 alpha-2 country code. */
  countryCode: string;
}

export interface Business {
  name: string;
  shortName: string;
  introduction: string;
  email: string;
  phone: string;
  address: Address | null;
  directions: string;
  frontDesk: OpeningHours[];
  aroundTheClock: string;
  enquiries: {
    title: string;
    introduction: string;
    usefulToInclude: string[];
  };
}

function parseAddress(value: string): Address | null {
  if (!value.trim()) return null;
  const [street, locality, region, postcode, countryCode] = value.split('\n');
  return { street, locality, region, postcode, countryCode };
}

export const business: Business = {
  name: site.name,
  shortName: site.name.replace(/\s+Pet Resort$/i, ''),
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address: parseAddress(postalAddress),
  directions,
  frontDesk: parseOpeningHours(deskHours),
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

/** Single-line address for display and map directions. */
export function formatAddress(address: Address): string {
  const regionAndPostcode = [address.region, address.postcode].filter(Boolean).join(' ');
  return [address.street, address.locality, regionAndPostcode].filter(Boolean).join(', ');
}

export const mapAddress = business.address
  ? `${formatAddress(business.address)}, ${business.address.countryCode}`
  : '';

/** tel: link target for an international or local display number. */
export function telHref(phone: string = business.phone): string {
  const number = phone.replace(/[^\d+]/g, '');
  return number ? `tel:${number}` : '';
}
