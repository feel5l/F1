import { describe, it, expect } from 'vitest';
import { filterLogsByDateRange } from './reportDateFilter';

function ts(date: Date) {
  return { toDate: () => date };
}

describe('filterLogsByDateRange', () => {
  const now = new Date('2026-05-16T15:00:00Z');

  it('returns all logs when range is all', () => {
    const logs = [
      { timestamp: ts(new Date('2020-01-01')) },
      { timestamp: ts(now) },
    ];
    expect(filterLogsByDateRange(logs, 'all', now)).toHaveLength(2);
  });

  it('keeps only logs on or after start of today', () => {
    const logs = [
      { timestamp: ts(new Date('2026-05-15T23:59:00Z')) },
      { timestamp: ts(new Date('2026-05-16T00:00:00Z')) },
    ];
    const filtered = filterLogsByDateRange(logs, 'today', now);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].timestamp.toDate().getUTCDate()).toBe(16);
  });

  it('applies a rolling seven-day window', () => {
    const logs = [
      { timestamp: ts(new Date('2026-05-08T12:00:00Z')) },
      { timestamp: ts(new Date('2026-05-10T12:00:00Z')) },
    ];
    const filtered = filterLogsByDateRange(logs, 'week', now);
    expect(filtered.map((l) => l.timestamp.toDate().getUTCDate())).toEqual([10]);
  });

  it('filters from the start of the calendar month', () => {
    const logs = [
      { timestamp: ts(new Date('2026-04-30T12:00:00Z')) },
      { timestamp: ts(new Date('2026-05-01T12:00:00Z')) },
    ];
    const filtered = filterLogsByDateRange(logs, 'month', now);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].timestamp.toDate().getUTCMonth()).toBe(4);
  });
});