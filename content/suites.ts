// Overnight suites, shown as key fobs on the key rack (Home and /suites/).
// Most frequent edits: nightlyUsd, availability and featured. Run `npm test` after editing.

export type Species = 'dog' | 'cat';

/**
 * taking-enquiries → "Taking enquiries", waitlist → "Ask about the waitlist",
 * closed → "Resting this season". None of these confirms a stay.
 */
export type Availability = 'taking-enquiries' | 'waitlist' | 'closed';

/** Colour of the celluloid fob. Each colour keeps light text readable in both themes. */
export type FobColour = 'raspberry' | 'quilt' | 'cocoa' | 'plum';

export interface Suite {
  /** Stable, URL-safe ID; also the anchor on /suites/ (e.g. /suites/#garden-room). */
  id: string;
  /** Room number engraved on the fob. Unique, 1–99. */
  number: number;
  name: string;
  species: Species;
  /** Floor size as written for visitors, e.g. "6 × 8 ft". */
  sizeFeet: string;
  /** Who the suite suits, one short phrase. */
  bestFor: string;
  features: string[];
  /** Price per night in whole US dollars for the first pet. */
  nightlyUsd: number;
  /** Price per night for each additional pet from the same household, or null when maxPets is 1. */
  extraPetUsd: number | null;
  /** Most pets from one household that can share the suite. */
  maxPets: number;
  availability: Availability;
  /** Shown on the Home key rack. Keep at least one featured suite per species. */
  featured: boolean;
  fob: FobColour;
}

export const availabilityLabel: Record<Availability, string> = {
  'taking-enquiries': 'Taking enquiries',
  waitlist: 'Ask about the waitlist',
  closed: 'Resting this season',
};

export const speciesLabel: Record<Species, { one: string; many: string }> = {
  dog: { one: 'Dog', many: 'Dogs' },
  cat: { one: 'Cat', many: 'Cats' },
};

export const suites: Suite[] = [
  {
    id: 'garden-room', number: 1, name: 'Garden Room', species: 'dog', sizeFeet: '6 × 8 ft',
    bestFor: 'Small and medium dogs',
    features: ['Raised cot with a fleece blanket', 'Its own door to the side garden', 'Morning sun'],
    nightlyUsd: 58, extraPetUsd: 26, maxPets: 2, availability: 'taking-enquiries', featured: true, fob: 'raspberry',
  },
  {
    id: 'hearth-suite', number: 2, name: 'Hearth Suite', species: 'dog', sizeFeet: '8 × 10 ft',
    bestFor: 'Large dogs who like to watch the world',
    features: ['Low window seat over the play yard', 'Orthopaedic bed', 'Braided rug by the stove'],
    nightlyUsd: 74, extraPetUsd: 30, maxPets: 2, availability: 'taking-enquiries', featured: true, fob: 'cocoa',
  },
  {
    id: 'family-den', number: 3, name: 'Family Den', species: 'dog', sizeFeet: '10 × 12 ft',
    bestFor: 'Siblings from one household',
    features: ['Two beds and a low sofa', 'Room for three', 'Own water bowl station'],
    nightlyUsd: 96, extraPetUsd: 28, maxPets: 3, availability: 'waitlist', featured: false, fob: 'quilt',
  },
  {
    id: 'quiet-cottage', number: 4, name: 'Quiet Cottage', species: 'dog', sizeFeet: '8 × 8 ft',
    bestFor: 'Seniors and nervous guests',
    features: ['Away from the play yard', 'Soft lamp and a radio on low', 'Extra garden visits'],
    nightlyUsd: 68, extraPetUsd: null, maxPets: 1, availability: 'taking-enquiries', featured: true, fob: 'plum',
  },
  {
    id: 'cat-loft', number: 5, name: 'Cat Loft', species: 'cat', sizeFeet: '4 × 6 ft, three levels',
    bestFor: 'Climbers',
    features: ['Three-level tree', 'Window onto the bird feeder', 'A hidey box for naps'],
    nightlyUsd: 38, extraPetUsd: 18, maxPets: 2, availability: 'taking-enquiries', featured: true, fob: 'quilt',
  },
  {
    id: 'cat-library', number: 6, name: 'Library Suite', species: 'cat', sizeFeet: '5 × 7 ft, shelved',
    bestFor: 'Pairs of cats',
    features: ['Bookcase shelves to climb', 'A warm sun spot', 'Separate litter corner'],
    nightlyUsd: 52, extraPetUsd: 20, maxPets: 2, availability: 'closed', featured: false, fob: 'raspberry',
  },
];

/** Lowest nightly price among suites that are not closed, for "from $38 a night". */
export function lowestNightly(list: readonly Suite[] = suites): number {
  const open = list.filter(suite => suite.availability !== 'closed');
  if (!open.length) throw new Error('suites: at least one suite must not be closed to quote a starting price');
  return Math.min(...open.map(suite => suite.nightlyUsd));
}
