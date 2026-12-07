import { describe, it, expect } from 'vitest';
import { buildReportsPieChartData } from './reportsPieChart';

const colors = {
  حاضر: '#16a34a',
  غائب: '#dc2626',
  متأخر: '#f59e0b',
  بعذر: '#3b82f6',
} as const;

describe('buildReportsPieChartData', () => {
  it('omits zero-value slices so Recharts does not render empty segments', () => {
    expect(
      buildReportsPieChartData(
        { present: 10, absent: 0, late: 2, excused: 0 },
        colors
      )
    ).toEqual([
      { name: 'حاضر', value: 10, color: '#16a34a' },
      { name: 'متأخر', value: 2, color: '#f59e0b' },
    ]);
  });

  it('returns empty array when all buckets are zero', () => {
    expect(
      buildReportsPieChartData({ present: 0, absent: 0, late: 0, excused: 0 }, colors)
    ).toEqual([]);
  });
});