import { describe, it, expect } from 'vitest';
import { filterNavItemsForRole, getRoleLabel, resolveNavRole } from './navAccess';

describe('resolveNavRole', () => {
  it('falls back to TEACHER when role missing and not admin', () => {
    expect(resolveNavRole(undefined, false)).toBe('TEACHER');
  });

  it('falls back to ADMIN when isAdmin flag set without appRole', () => {
    expect(resolveNavRole(undefined, true)).toBe('ADMIN');
  });
});

describe('filterNavItemsForRole', () => {
  it('hides admin-only routes from teachers', () => {
    const paths = filterNavItemsForRole('TEACHER').map((i) => i.path);
    expect(paths).toContain('/attendance');
    expect(paths).not.toContain('/classes');
    expect(paths).not.toContain('/staff');
  });

  it('exposes staff management to supervisors only among non-admins', () => {
    const supervisorPaths = filterNavItemsForRole('SUPERVISOR').map((i) => i.path);
    expect(supervisorPaths).toContain('/staff');
    expect(supervisorPaths).not.toContain('/attendance');
  });
});

describe('getRoleLabel', () => {
  it('returns Arabic labels for known roles', () => {
    expect(getRoleLabel('ATTENDANCE_OFFICER')).toBe('مسؤول غياب');
    expect(getRoleLabel('UNKNOWN')).toBe('موظف');
  });
});