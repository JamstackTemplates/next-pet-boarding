// Add-ons shown on the "room service" card on /suites/. Edit prices and notes here.

export interface Extra {
  /** Stable, URL-safe ID. */
  id: string;
  name: string;
  /** Whole US dollars; 0 is shown as "No charge". */
  priceUsd: number;
  appliesTo: 'dog' | 'cat' | 'all';
  note: string;
}

export const extras: Extra[] = [
  { id: 'going-home-bath', name: 'Going-home bath', priceUsd: 35, appliesTo: 'dog', note: 'Shampoo, towel dry and brush on your last day' },
  { id: 'extra-trail-walk', name: 'Extra trail walk', priceUsd: 14, appliesTo: 'dog', note: 'Thirty minutes on the meadow loop' },
  { id: 'story-and-cuddle', name: 'Story and cuddle time', priceUsd: 8, appliesTo: 'all', note: 'Fifteen quiet minutes on a lap' },
  { id: 'puzzle-feeder', name: 'Puzzle feeder', priceUsd: 6, appliesTo: 'all', note: 'A stuffed enrichment toy at dinner' },
  { id: 'medication', name: 'Medication', priceUsd: 0, appliesTo: 'all', note: 'Given following your vet’s written dosage' },
];
