import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Reports.tsx wiring', () => {
  const source = readFileSync(resolve(__dirname, '../pages/Reports.tsx'), 'utf8');

  it('builds summary stats via shared reports KPI helper', () => {
    expect(source).toMatch(/buildReportsPageStats/);
  });

  it('filters logs by shared date-range helper and class access helper', () => {
    expect(source).toMatch(/filterLogsByReportsDateRange/);
    expect(source).toMatch(/filterClassesForUser/);
  });

  it('aggregates chart trend buckets via shared helper', () => {
    expect(source).toMatch(/aggregateReportsTrendByDay/);
  });

  it('builds pie chart slices and CSV rows via shared helpers', () => {
    expect(source).toMatch(/buildReportsPieChartData/);
    expect(source).toMatch(/formatCsvRow/);
  });
});