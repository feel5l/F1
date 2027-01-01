import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const reportsSrc = readFileSync(resolve(__dirname, '../pages/Reports.tsx'), 'utf8');
const dashboardSrc = readFileSync(resolve(__dirname, '../pages/Dashboard.tsx'), 'utf8');

describe('reports and dashboard stats wiring', () => {
  it('Reports delegates rate and status aggregation to attendanceStats helpers', () => {
    expect(reportsSrc).toContain('countAttendanceStatuses(logsData)');
    expect(reportsSrc).toContain('computeReportsAttendanceRate(present, late, excused, total)');
    expect(reportsSrc).not.toMatch(/logsData\.filter\(l => l\.status === 'حاضر'\)/);
  });

  it('Dashboard uses shared dashboard attendance rate helper', () => {
    expect(dashboardSrc).toContain('computeDashboardAttendanceRate(');
  });
});