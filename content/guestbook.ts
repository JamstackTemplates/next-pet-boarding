// Guest book notes on Home. Sample entries for this gallery template; replace with real,
// permitted quotes from owners.

export interface GuestNote {
  /** Stable, URL-safe ID. */
  id: string;
  quote: string;
  /** Pet name, breed and the owner's first initial. */
  signedAs: string;
}

export const guestbook: GuestNote[] = [
  { id: 'biscuit', quote: 'She came home tired, clean and smelling faintly of the bedtime biscuits. The photo of her on the window seat is now my lock screen.', signedAs: 'Biscuit, golden retriever, and R.' },
  { id: 'mochi-and-pip', quote: 'Two shy cats, one week, zero sulking. They had the whole Cat Loft to themselves and a view of the bird feeder.', signedAs: 'Mochi & Pip, and J.' },
  { id: 'hank', quote: 'Hank is fourteen and doesn’t do noise. The Quiet Cottage and the radio on low were exactly right.', signedAs: 'Hank, old beagle, and T.' },
];
