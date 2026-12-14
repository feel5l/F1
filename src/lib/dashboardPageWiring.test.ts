import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const dashboardSrc = readFileSync(resolve(__dirname, '../pages/Dashboard.tsx'), 'utf8');

describe('Dashboard page wiring (KPI helpers + teacher scoping)', () => {
  it('derives headline stats from buildDashboardAttendanceKpisFromLogs', () => {
    expect(dashboardSrc).toContain('buildDashboardAttendanceKpisFromLogs');
    expect(dashboardSrc).toMatch(
      /const kpis = buildDashboardAttendanceKpisFromLogs\(logs,\s*totalStudents\)/
    );
    expect(dashboardSrc).toMatch(/absentToday:\s*kpis\.absentToday/);
    expect(dashboardSrc).toMatch(/attendanceRate:\s*kpis\.attendanceRate/);
  });

  it('scopes total students by role via canViewAllClasses and Firestore in-chunks', () => {
    expect(dashboardSrc).toContain('canViewAllClasses');
    expect(dashboardSrc).toMatch(/where\('teacherEmail',\s*'==',\s*user\?\.email\)/);
    expect(dashboardSrc).toContain('chunkForFirestoreIn');
    expect(dashboardSrc).toMatch(/where\('classId',\s*'in',\s*chunk\)/);
  });

  it('scopes today logs for teachers via shouldScopeAttendanceLogsByTeacherEmail', () => {
    expect(dashboardSrc).toContain('shouldScopeAttendanceLogsByTeacherEmail');
    expect(dashboardSrc).toMatch(/if \(scopeLogsByTeacher && user\?\.email\)/);
    expect(dashboardSrc).toMatch(/where\('teacherEmail',\s*'==',\s*user\.email\)/);
  });
});