import { describe, it, expect } from 'vitest';
import { filterAttendanceLogsByDateRange } from './reportsLogDateRange';

function logAt(iso: string) {
  const date = new Date(iso);
  return { id: iso, timestamp: { toDate: () => date } };
}

describe('filterAttendanceLogsByDateRange', () => {
  const now = new Date('2026-12-09T15:30:00.000Z');

  it('returns all logs when range is all', () => {
    const logs = [logAt('2020-01-01T00:00:00Z'), logAt('2026-12-09T12:00:00Z')];
    expect(filterAttendanceLogsByDateRange(logs, 'all', now)).toHaveLength(2);
  });

  it('today includes logs at start of local day and excludes earlier', () => {
    const logs = [
      logAt('2026-12-08T23:59:59.999Z'),
      logAt('2026-12-09T00:00:00.000Z'),
      logAt('2026-12-09T23:00:00.000Z'),
    ];
    const filtered = filterAttendanceLogsByDateRange(logs, 'today', now);
    expect(filtered.map((l) => l.id)).toEqual([
      '2026-12-09T00:00:00.000Z',
      '2026-12-09T23:00:00.000Z',
    ]);
  });

  it('week keeps logs within the last 7 days from now', () => {
    const logs = [
      logAt('2026-12-01T12:00:00Z'),
      logAt('2026-12-03T00:00:00Z'),
      logAt('2026-12-09T10:00:00Z'),
    ];
    const filtered = filterAttendanceLogsByDateRange(logs, 'week', now);
    expect(filtered.map((l) => l.id)).toEqual([
      '2026-12-03T00:00:00Z',
      '2026-12-09T10:00:00Z',
    ]);
  });

  it('month keeps logs from start of calendar month', () => {
    const logs = [
      logAt('2026-11-30T23:00:00Z'),
      logAt('2026-12-01T00:00:00Z'),
      logAt('2026-12-15T12:00:00Z'),
    ];
    const filtered = filterAttendanceLogsByDateRange(logs, 'month', now);
    expect(filtered.map((l) => l.id)).toEqual([
      '2026-12-01T00:00:00Z',
      '2026-12-15T12:00:00Z',
    ]);
  });
});