// The daily routine, written into the guest register on /day/ and teased on Home.
// Keep entries in time order within one day (HH:MM, 24-hour). Most frequent edits: times and descriptions.

export type ScheduleFor = 'dog' | 'cat' | 'all';
export type ScheduleIcon = 'sun' | 'bowl' | 'suitcase' | 'ball' | 'yarn' | 'moon' | 'brush' | 'paw' | 'camera' | 'biscuit';

export interface ScheduleItem {
  /** Stable, URL-safe ID. */
  id: string;
  /** Local time in site.config.json's timeZone, HH:MM 24-hour. */
  time: string;
  title: string;
  description: string;
  for: ScheduleFor;
  icon: ScheduleIcon;
  /** Shown on the Home clothesline teaser (keep it to about five). */
  teaser?: boolean;
}

export const schedule: ScheduleItem[] = [
  { id: 'wake-up', time: '07:00', title: 'Curtains open', for: 'all', icon: 'sun', description: 'Lights up slowly, a first garden visit for dogs and a litter refresh for cats.' },
  { id: 'breakfast', time: '07:30', title: 'Breakfast', for: 'all', icon: 'bowl', teaser: true, description: 'Your food, your measurements, served in each guest’s own bowl.' },
  { id: 'daycare-arrivals', time: '07:30', title: 'Daycare arrivals', for: 'dog', icon: 'suitcase', description: 'Daycare friends arrive and settle in with a sniff around.' },
  { id: 'morning-play', time: '09:00', title: 'Group play', for: 'dog', icon: 'ball', teaser: true, description: 'Small groups matched by size and energy, always supervised.' },
  { id: 'cat-hour', time: '10:00', title: 'Cat lounge hour', for: 'cat', icon: 'yarn', description: 'Turns in the sunroom with wand toys and the window perch.' },
  { id: 'quiet-hour', time: '12:00', title: 'Quiet hour', for: 'all', icon: 'moon', teaser: true, description: 'Curtains drawn and soft radio until 2 pm. Puppies and seniors have lunch.' },
  { id: 'enrichment', time: '14:00', title: 'Enrichment', for: 'all', icon: 'brush', description: 'Sniff boxes, puzzle feeders and a good brush.' },
  { id: 'trail-walk', time: '15:30', title: 'Trail walk', for: 'dog', icon: 'paw', teaser: true, description: 'On-lead walks round the meadow loop, in pairs.' },
  { id: 'dinner', time: '17:00', title: 'Dinner', for: 'all', icon: 'bowl', description: 'Second meal of the day and any medication.' },
  { id: 'photo-message', time: '17:30', title: 'Photo message', for: 'all', icon: 'camera', description: 'One photo and a short note sent to each owner.' },
  { id: 'evening-garden', time: '19:30', title: 'Evening garden', for: 'dog', icon: 'paw', description: 'A last stretch and sniff before bed.' },
  { id: 'bedtime-biscuit', time: '20:30', title: 'Bedtime biscuit', for: 'all', icon: 'biscuit', teaser: true, description: 'A biscuit (or a lick of tuna), lamps down. Staff stay on site overnight.' },
];

/** Overnight checks, shown as text only. These are not opening hours. */
export const nightChecks = ['23:00', '03:00'];
