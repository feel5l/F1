import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('Logs.tsx RBAC (attendance log list scope)', () => {
  const source = readFileSync(resolve(__dirname, '../pages/Logs.tsx'), 'utf8');

  it('scopes log queries via shouldScopeAttendanceLogsByTeacherEmail, not isAdmin alone', () => {
    expect(source).toMatch(/shouldScopeAttendanceLogsByTeacherEmail/);
    expect(source).toMatch(/staffMember\?\.appRole/);
    expect(source).not.toMatch(/if \(isAdmin\) \{[\s\S]*attendanceLogs[\s\S]*\} else/);
  });

  it('refetches logs when staff appRole resolves (parity with Reports/Attendance)', () => {
    expect(source).toMatch(/\}, \[user\?\.email, isAdmin, staffMember\?\.appRole\]\);/);
  });

  it('uses teacherEmail + orderBy timestamp when scoped (Firestore composite index contract)', () => {
    expect(source).toMatch(/where\('teacherEmail', '==', user\.email\)/);
    expect(source).toMatch(/orderBy\('timestamp', 'desc'\)/);
    expect(source).toMatch(/limit\(100\)/);
  });
});