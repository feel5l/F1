import { describe, it, expect } from 'vitest';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  canViewAllClasses,
  deriveAuthRoleFlags,
  getRoleLabel,
  isRoleAllowedForNav,
  resolveEffectiveRole,
  shouldBootstrapAdminRole,
  shouldScopeAttendanceLogsByTeacherEmail,
} from './roleAccess';

describe('deriveAuthRoleFlags', () => {
  it('defaults all flags false when appRole is missing', () => {
    expect(deriveAuthRoleFlags(undefined)).toEqual({
      isAdmin: false,
      isTeacher: false,
      isSupervisor: false,
    });
  });

  it('marks TEACHER_LEADER as teacher but not admin', () => {
    expect(deriveAuthRoleFlags('TEACHER_LEADER')).toEqual({
      isAdmin: false,
      isTeacher: true,
      isSupervisor: false,
    });
  });

  it('marks SUPERVISOR only as supervisor', () => {
    expect(deriveAuthRoleFlags('SUPERVISOR')).toEqual({
      isAdmin: false,
      isTeacher: false,
      isSupervisor: true,
    });
  });

  it('does not treat ATTENDANCE_OFFICER as teacher (attendance UI scope)', () => {
    expect(deriveAuthRoleFlags('ATTENDANCE_OFFICER')).toEqual({
      isAdmin: false,
      isTeacher: false,
      isSupervisor: false,
    });
  });
});

describe('canViewAllClasses', () => {
  it('allows admin and attendance officer', () => {
    expect(canViewAllClasses(true, undefined)).toBe(true);
    expect(canViewAllClasses(false, 'ATTENDANCE_OFFICER')).toBe(true);
  });

  it('allows teacher leaders and supervisors (reports/attendance class pickers)', () => {
    expect(canViewAllClasses(false, 'TEACHER_LEADER')).toBe(true);
    expect(canViewAllClasses(false, 'SUPERVISOR')).toBe(true);
  });

  it('denies plain teachers', () => {
    expect(canViewAllClasses(false, 'TEACHER')).toBe(false);
  });
});

describe('shouldScopeAttendanceLogsByTeacherEmail', () => {
  it('scopes plain teachers only', () => {
    expect(shouldScopeAttendanceLogsByTeacherEmail(false, 'TEACHER')).toBe(true);
  });

  it('does not scope elevated roles that may list all logs in Firestore rules', () => {
    expect(shouldScopeAttendanceLogsByTeacherEmail(false, 'ATTENDANCE_OFFICER')).toBe(false);
    expect(shouldScopeAttendanceLogsByTeacherEmail(false, 'TEACHER_LEADER')).toBe(false);
    expect(shouldScopeAttendanceLogsByTeacherEmail(false, 'SUPERVISOR')).toBe(false);
    expect(shouldScopeAttendanceLogsByTeacherEmail(true, undefined)).toBe(false);
  });
});

describe('shouldBootstrapAdminRole', () => {
  it('bootstraps only the configured admin email without an existing role', () => {
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, null)).toBe(true);
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: 'ADMIN' })).toBe(false);
    expect(shouldBootstrapAdminRole('other@ghiabi.com', null)).toBe(false);
  });

  it('treats empty role string as missing (re-bootstrap eligible)', () => {
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: '' })).toBe(true);
  });

  it('does not re-bootstrap when role field is whitespace-only (truthy in Firestore doc)', () => {
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: '   ' })).toBe(false);
  });

  it('does not re-bootstrap when any non-empty role string exists, even if invalid later', () => {
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: 'SUPERADMIN' })).toBe(false);
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: 'admin' })).toBe(false);
  });
});

describe('resolveEffectiveRole', () => {
  it('falls back to TEACHER when no staff role', () => {
    expect(resolveEffectiveRole(undefined, false)).toBe('TEACHER');
    expect(resolveEffectiveRole(undefined, true)).toBe('ADMIN');
  });
});

describe('navigation access', () => {
  it('restricts students page to admin and teacher leader', () => {
    const allowed = ['ADMIN', 'TEACHER_LEADER'];
    expect(isRoleAllowedForNav('ADMIN', allowed)).toBe(true);
    expect(isRoleAllowedForNav('TEACHER', allowed)).toBe(false);
  });

  it('returns Arabic labels for known roles', () => {
    expect(getRoleLabel('ATTENDANCE_OFFICER')).toBe('مسؤول غياب');
    expect(getRoleLabel('UNKNOWN')).toBe('موظف');
  });
});