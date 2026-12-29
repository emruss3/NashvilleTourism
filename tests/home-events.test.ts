import assert from 'node:assert/strict';
import test from 'node:test';
import { homeEvents, tabOf, TABS } from '../src/lib/home-events.ts';
import type { LiveEvent } from '../src/lib/feeds/ticketmaster.ts';

test('homepage keeps the same first three ticket links in every tab, including sparse categories', () => {
  const feed: LiveEvent[] = Array.from({ length: 200 }, (_, i) => ({
    id: String(i), name: 'Show ' + i, date: '2026-12-30', city: 'Nashville',
    venue: 'Theatre', ticketUrl: 'https://example.org/show/' + i, source: 'ticketmaster',
    segment: i < 180 ? 'Music' : ['Arts', 'Food', 'Sports', undefined][i % 4],
  }));
  for (const length of [0, 1, 3, 100, 182, 200]) {
    const events = feed.slice(0, length);
    const reduced = homeEvents(events);
    assert.ok(reduced.length <= 12);
    for (const { key } of TABS) {
      const visible = (rows: LiveEvent[]) => rows.filter(e => key === 'all' || tabOf(e) === key).slice(0, 3);
      assert.deepEqual(visible(reduced), visible(events));
    }
  }
});
