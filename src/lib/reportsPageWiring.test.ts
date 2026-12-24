import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const reportsSrc = readFileSync(resolve(__dirname, '../pages/Reports.tsx'), 'utf8');

describe('Reports page wiring (KPI date filter + CSV export)', () => {
  it('applies shared date-range filter after Firestore fetch', () => {
    expect(reportsSrc).toContain('filterAttendanceLogsByDateRange');
    expect(reportsSrc).toMatch(
      /logsData = filterAttendanceLogsByDateRange\(logsData,\s*dateRange,\s*new Date\(\)\)/
    );
  });

  it('derives headline stats from buildReportsPageStats', () => {
    expect(reportsSrc).toContain('buildReportsPageStats');
    expect(reportsSrc).toMatch(/setStats\(buildReportsPageStats\(logsData\)\)/);
  });

  it('builds downloadable CSV via formatCsvRow', () => {
    expect(reportsSrc).toContain('formatCsvRow');
    expect(reportsSrc).toMatch(/formatCsvRow\(e\.map\(String\)\)/);
  });

  it('scopes teacher logs with shouldScopeAttendanceLogsByTeacherEmail', () => {
    expect(reportsSrc).toContain('shouldScopeAttendanceLogsByTeacherEmail');
    expect(reportsSrc).toMatch(/where\('teacherEmail',\s*'==',\s*user\.email\)/);
  });

  it('derives chart trend buckets via aggregateReportsTrendByDay', () => {
    expect(reportsSrc).toContain('aggregateReportsTrendByDay');
    expect(reportsSrc).toMatch(
      /const trendData = React\.useMemo\(\(\) => aggregateReportsTrendByDay\(logs\),\s*\[logs\]\)/
    );
  });
});