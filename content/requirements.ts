// Health requirements and the packing list, shown on /requirements/ ("Before you stay").
// Sample requirements for this template; owners should follow their own vet's advice.
// Most frequent edits: vaccination timing and the house rules.
import type { Species } from './suites.ts';

export interface Vaccination {
  /** Stable, URL-safe ID. */
  id: string;
  species: Species;
  name: string;
  /** true = required to stay; false = recommended. */
  required: boolean;
  /** When it must have been given, as written for visitors. */
  timing: string;
  note?: string;
}

export interface HouseRule {
  /** Stable, URL-safe ID. */
  id: string;
  text: string;
}

export interface PackingItem {
  /** Stable, URL-safe ID. */
  id: string;
  label: string;
  note: string;
}

export const vaccinations: Vaccination[] = [
  { id: 'dog-rabies', species: 'dog', name: 'Rabies', required: true, timing: 'Current, as shown on your vet’s certificate' },
  { id: 'dog-dhpp', species: 'dog', name: 'DHPP / DAPP', required: true, timing: 'Current' },
  { id: 'dog-bordetella', species: 'dog', name: 'Bordetella (kennel cough)', required: true, timing: 'Within 12 months, given at least 7 days before arrival' },
  { id: 'dog-influenza', species: 'dog', name: 'Canine influenza H3N2 / H3N8', required: false, timing: 'Recommended for daycare regulars' },
  { id: 'dog-lepto', species: 'dog', name: 'Leptospirosis', required: false, timing: 'Recommended, as our walks cross meadow and creek' },
  { id: 'cat-rabies', species: 'cat', name: 'Rabies', required: true, timing: 'Current' },
  { id: 'cat-fvrcp', species: 'cat', name: 'FVRCP', required: true, timing: 'Current, given at least 7 days before arrival' },
  { id: 'cat-felv', species: 'cat', name: 'FeLV', required: false, timing: 'Recommended' },
];

/** How many hours before arrival the vet's records must reach us. */
export const recordsNoticeHours = 48;

export const houseRules: HouseRule[] = [
  { id: 'records', text: `Vaccination records come from your vet at least ${recordsNoticeHours} hours before arrival. We can’t vaccinate on site.` },
  { id: 'flea-tick', text: 'Every guest is on flea and tick prevention.' },
  { id: 'min-age', text: 'Dogs are at least 16 weeks old and cats at least 12 weeks to board.' },
  { id: 'daycare-neuter', text: 'Dogs over 7 months are spayed or neutered to join group daycare.' },
  { id: 'trial', text: 'Dogs new to us start with a free half-day temperament trial.' },
];

export const packingList: PackingItem[] = [
  { id: 'food', label: 'Their usual food', note: 'Pre-portioned into bags if you can' },
  { id: 'medication', label: 'Medication', note: 'In the original packaging, with written dosage' },
  { id: 'bedding', label: 'Something that smells of home', note: 'A blanket or an old tee' },
  { id: 'lead-collar', label: 'Lead and collar', note: 'With an ID tag' },
  { id: 'comfort-toy', label: 'One favourite toy', note: 'We can’t promise it survives group play' },
  { id: 'contacts', label: 'Your travel number', note: 'And your vet’s details' },
];
