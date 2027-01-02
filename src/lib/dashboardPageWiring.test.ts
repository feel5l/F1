import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const dashboardSrc = readFileSync(resolve(__dirname, '../pages/Dashboard.tsx'), 'utf8');

describe('Dashboard page wiring', () => {
  it('computes KPI rate via shared dashboard helper', () => {
    expect(dashboardSrc).toContain('computeDashboardAttendanceRate');
  });

  it('scopes today logs by teacher when not admin', () => {
    expect(dashboardSrc).toMatch(/where\('teacherEmail', '==', user\.email\)/);
  });
});