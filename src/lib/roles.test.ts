import { describe, it, expect } from 'vitest';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  applyRoleFromCollection,
  canViewAllClasses,
  deriveAuthFlags,
  filterClassesForTeacher,
  isBootstrapAdminEmail,
  needsBootstrapAdminRole,
  staffFromRoleFallback,
} from './roles';
import type { StaffMember } from '../types';

const baseStaff: StaffMember = {
  fullName: 'Test',
  nationalId: '1',
  phone: '05',
  role: 'معلم',
  email: 't@school.com',
  specialization: 'math',
};

describe('deriveAuthFlags', () => {
  it('marks TEACHER_LEADER as teacher', () => {
    expect(deriveAuthFlags('TEACHER_LEADER').isTeacher).toBe(true);
    expect(deriveAuthFlags('TEACHER_LEADER').isAdmin).toBe(false);
  });

  it('marks ATTENDANCE_OFFICER as neither admin nor teacher', () => {
    const flags = deriveAuthFlags('ATTENDANCE_OFFICER');
    expect(flags.isAdmin).toBe(false);
    expect(flags.isTeacher).toBe(false);
    expect(flags.isSupervisor).toBe(false);
  });
});

describe('canViewAllClasses', () => {
  it('allows supervisors and attendance officers', () => {
    expect(canViewAllClasses(false, 'SUPERVISOR')).toBe(true);
    expect(canViewAllClasses(false, 'ATTENDANCE_OFFICER')).toBe(true);
  });

  it('restricts plain teachers', () => {
    expect(canViewAllClasses(false, 'TEACHER')).toBe(false);
  });
});

describe('filterClassesForTeacher', () => {
  const classes = [
    { id: '1', teacherEmail: 'a@x.com' },
    { id: '2', teacherEmail: 'b@x.com' },
  ];

  it('returns all classes when seeAll is true', () => {
    expect(filterClassesForTeacher(classes, 'a@x.com', true)).toHaveLength(2);
  });

  it('scopes to homeroom teacher email', () => {
    expect(filterClassesForTeacher(classes, 'a@x.com', false)).toEqual([classes[0]]);
  });
});

describe('bootstrap admin role (PR #2)', () => {
  it('detects bootstrap email constant', () => {
    expect(isBootstrapAdminEmail(BOOTSTRAP_ADMIN_EMAIL)).toBe(true);
    expect(isBootstrapAdminEmail('other@gmail.com')).toBe(false);
  });

  it('needs bootstrap only when roles doc has no role', () => {
    expect(needsBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, null)).toBe(true);
    expect(needsBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: 'ADMIN' })).toBe(false);
    expect(needsBootstrapAdminRole('t@x.com', null)).toBe(false);
  });

  it('overwrites staff appRole from roles collection', () => {
    const merged = applyRoleFromCollection({ ...baseStaff, appRole: 'TEACHER' }, 'ADMIN');
    expect(merged.appRole).toBe('ADMIN');
  });

  it('builds minimal staff row from role-only user', () => {
    const row = staffFromRoleFallback('Ali', 'ali@x.com', 'TEACHER_LEADER');
    expect(row.appRole).toBe('TEACHER_LEADER');
    expect(row.fullName).toBe('Ali');
    expect(row.nationalId).toBe('');
  });
});