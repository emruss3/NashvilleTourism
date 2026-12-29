import type { LiveEvent } from './feeds/ticketmaster';

export const HOME_EVENT_LIMIT = 3;

export const TABS = [
  { key: 'all', label: 'All' },
  { key: 'music', label: 'Music' },
  { key: 'arts', label: 'Arts' },
  { key: 'food', label: 'Food' },
  { key: 'culture', label: 'Culture' },
] as const;

export type TabKey = (typeof TABS)[number]['key'];

export function tabOf(event: LiveEvent): Exclude<TabKey, 'all'> {
  const segment = (event.segment || '').toLowerCase();
  const genre = (event.genre || '').toLowerCase();
  if (segment.includes('music')) return 'music';
  if (segment.includes('arts') || segment.includes('theat')) return 'arts';
  if (genre.includes('food') || genre.includes('drink') || genre.includes('culinary')) return 'food';
  return 'culture';
}

// Keep chronological order. The first three overall are necessarily among
// the first three of their respective tabs, so All needs no extra rows.
export function homeEvents(events: LiveEvent[]): LiveEvent[] {
  const counts = new Map<TabKey, number>();
  return events.filter((event) => {
    const tab = tabOf(event);
    const count = counts.get(tab) ?? 0;
    if (count >= HOME_EVENT_LIMIT) return false;
    counts.set(tab, count + 1);
    return true;
  });
}
