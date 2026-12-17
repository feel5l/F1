import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const pagesDir = resolve(__dirname, '../pages');

function readPage(name: string): string {
  return readFileSync(resolve(pagesDir, name), 'utf8');
}

describe('page RBAC wiring (reports & dashboard parity with Logs/Attendance)', () => {
  const sharedImports =
    /canViewAllClasses[\s\S]*shouldScopeAttendanceLogsByTeacherEmail/;

  it('Reports scopes classes and logs via shared roleAccess helpers', () => {
    const src = readPage('Reports.tsx');
    expect(src).toMatch(sharedImports);
    expect(src).toContain('filterClassesForUser');
    expect(src).not.toMatch(/if \(isAdmin\) \{\s*setClasses\(classList\)/);
    expect(src).not.toMatch(/if \(!isAdmin && user\?\.email\)/);
  });

  it('Dashboard scopes student totals and today logs via shared roleAccess helpers', () => {
    const src = readPage('Dashboard.tsx');
    expect(src).toMatch(sharedImports);
    expect(src).toContain('staffMember');
    expect(src).not.toMatch(/if \(isAdmin\) \{\s*const studentsSnap/);
    expect(src).not.toMatch(/if \(!isAdmin && user\?\.email\)/);
  });

  it('Attendance and Logs remain wired to the same helpers', () => {
    expect(readPage('Attendance.tsx')).toContain('canViewAllClasses');
    expect(readPage('Logs.tsx')).toContain('shouldScopeAttendanceLogsByTeacherEmail');
  });
});