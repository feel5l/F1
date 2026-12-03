import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/**
 * Client log list scope (shouldScopeAttendanceLogsByTeacherEmail) must match
 * Firestore list privileges on attendanceLogs for elevated staff roles.
 */
describe('Firestore attendanceLogs list vs client log scope', () => {
  const rules = readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8');

  it('allows school-wide list for attendance officer, teacher leader, and supervisor', () => {
    const listRule = rules.match(
      /match \/attendanceLogs\/\{logId\} \{[\s\S]*?allow read, list:([^;]+);/
    );
    expect(listRule?.[1]).toBeDefined();
    const clause = listRule![1];
    expect(clause).toMatch(/isAttendanceOfficer\(\)/);
    expect(clause).toMatch(/isTeacherLeader\(\)/);
    expect(clause).toMatch(/isSupervisor\(\)/);
    expect(clause).toMatch(/resource\.data\.teacherEmail == request\.auth\.token\.email/);
  });
});