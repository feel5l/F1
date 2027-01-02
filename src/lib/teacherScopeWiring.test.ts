import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const attendanceSrc = readFileSync(resolve(__dirname, '../pages/Attendance.tsx'), 'utf8');
const dashboardSrc = readFileSync(resolve(__dirname, '../pages/Dashboard.tsx'), 'utf8');
const reportsSrc = readFileSync(resolve(__dirname, '../pages/Reports.tsx'), 'utf8');
const logsSrc = readFileSync(resolve(__dirname, '../pages/Logs.tsx'), 'utf8');

describe('teacher data scope wiring (class / log isolation)', () => {
  it('Attendance scopes classes via canViewAllClasses or teacherEmail', () => {
    expect(attendanceSrc).toContain('canViewAllClasses(isAdmin, staffMember?.appRole)');
    expect(attendanceSrc).toMatch(/list\.filter\(c => c\.teacherEmail === user\?\.email\)/);
    expect(attendanceSrc).toMatch(/teacherEmail: user\.email/);
  });

  it('Dashboard limits non-admin stats to assigned classes and own logs', () => {
    expect(dashboardSrc).toMatch(/if \(isAdmin\)/);
    expect(dashboardSrc).toMatch(/where\('teacherEmail', '==', user\?\.email\)/);
    expect(dashboardSrc).toMatch(/if \(!isAdmin && user\?\.email\)/);
  });

  it('Reports scopes classes via filterClassesForUser and log queries for non-admin teachers', () => {
    expect(reportsSrc).toContain('filterClassesForUser(classList, isAdmin, staffMember?.appRole, user?.email)');
    expect(reportsSrc).toMatch(/if \(!isAdmin && user\?\.email\)/);
    expect(reportsSrc).toMatch(/where\('teacherEmail', '==', user\.email\)/);
    expect(reportsSrc).toContain('filterLogsByDateRange');
    expect(reportsSrc).toContain('computeReportsAttendanceRate');
  });

  it('Logs queries attendance sessions for the signed-in teacher when not admin', () => {
    expect(logsSrc).toMatch(/where\('teacherEmail', '==', user\?\.email\)/);
  });
});