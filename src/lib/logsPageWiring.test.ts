import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const logsSrc = readFileSync(resolve(__dirname, '../pages/Logs.tsx'), 'utf8');

describe('Logs page wiring (RBAC scoping + WhatsApp guardians)', () => {
  it('scopes Firestore query for plain teachers via shared roleAccess helper', () => {
    expect(logsSrc).toContain('shouldScopeAttendanceLogsByTeacherEmail');
    expect(logsSrc).toMatch(/where\('teacherEmail',\s*'==',\s*user\?\.email\)/);
  });

  it('re-scopes the Firestore query when staff appRole resolves after login', () => {
    expect(logsSrc).toMatch(
      /shouldScopeAttendanceLogsByTeacherEmail\(isAdmin,\s*staffMember\?\.appRole\)/
    );
    expect(logsSrc).toContain('}, [user?.email, isAdmin, staffMember?.appRole]);');
  });

  it('builds WhatsApp links through guardian helpers (not inline wa.me strings)', () => {
    expect(logsSrc).toContain('hasGuardianPhone');
    expect(logsSrc).toContain('sanitizeGuardianPhone');
    expect(logsSrc).toContain('buildAbsenceWhatsAppMessage');
    expect(logsSrc).toContain('buildGuardianWhatsAppUrl');
    expect(logsSrc).not.toMatch(/wa\.me\/\$\{/);
  });
});