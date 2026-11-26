import type { ScheduleIcon } from '../../content/schedule';

/** 24px line icons in the shared outline style. Decorative unless a label is passed. */
export type IconName = ScheduleIcon | 'key' | 'phone' | 'pin' | 'envelope' | 'syringe' | 'bell' | 'clock';

const PATHS: Record<IconName, string> = {
  sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  bowl: 'M3 11h18c0 5-4 8-9 8s-9-3-9-8zM7 19l-1 2h12l-1-2M8 8c1-2 2-2 3 0M13 7c1-2 2-2 3 0',
  suitcase: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16M9 13v2M15 13v2',
  ball: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM4 9c5 3 11 3 16 0M4 15c5-3 11-3 16 0',
  yarn: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM6 8c5 0 9 4 10 10M5 13c4 0 7 2 8 7M9 4.6c3 2 6 6 7 11M19 18l3 3',
  moon: 'M20 15A8 8 0 1 1 9 4a6.5 6.5 0 0 0 11 11z',
  brush: 'M4 20l7-7M11 13l2 2M9 11l6-6 4 4-6 6zM12 8l1 1M14 6l1 1M16 10l1 1',
  paw: 'M12 13c-3 0-6 3-6 5.5S8 21 12 19.5 18 21 18 18.5 15 13 12 13zM6.5 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM10 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM14 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  biscuit: 'M5 9a2.5 2.5 0 1 1 3-3h8a2.5 2.5 0 1 1 3 3v6a2.5 2.5 0 1 1-3 3H8a2.5 2.5 0 1 1-3-3z',
  key: 'M8 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 12l9 9M17 18l2-2M15 16l2-2',
  phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
  pin: 'M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12zM12 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  envelope: 'M3 6h18v12H3zM3 6l9 7 9-7',
  syringe: 'M18 2l4 4M20 4l-9 9M8 10l6 6M14 8l-8 8-2 4 4-2 8-8M17 7l-1 1',
  bell: 'M5 17h14M6 17a6 6 0 0 1 12 0M12 9V7M10 7h4M3 20h18',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
};

export function Icon({ name, className = 'h-6 w-6', label }: { name: IconName; className?: string; label?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
    {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: false })}>
    <path d={PATHS[name]} />
  </svg>;
}
