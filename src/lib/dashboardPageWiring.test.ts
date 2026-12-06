import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Dashboard.tsx wiring', () => {
  const source = readFileSync(resolve(__dirname, '../pages/Dashboard.tsx'), 'utf8');

  it('derives today KPIs via shared dashboard attendance helper', () => {
    expect(source).toMatch(/buildDashboardAttendanceKpisFromLogs/);
  });

  it('waits for signed-in user before querying Firestore stats', () => {
    expect(source).toMatch(/if \(user\) fetchStats\(\)/);
  });

  it('refetches KPIs when staff appRole resolves', () => {
    expect(source).toMatch(/\}, \[user, isAdmin, staffMember\?\.appRole\]\);/);
  });
});