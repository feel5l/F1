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
  it('fail-closes when appRole is missing (signed-out or unresolved staff)', () => {
    expect(deriveAuthRoleFlags(undefined)).toEqual({
      isAdmin: false,
      isTeacher: false,
      isSupervisor: false,
    });
  });

  it('marks ADMIN only as admin', () => {
    expect(deriveAuthRoleFlags('ADMIN')).toEqual({
      isAdmin: true,
      isTeacher: false,
      isSupervisor: false,
    });
  });

  it('marks plain TEACHER as teacher only', () => {
    expect(deriveAuthRoleFlags('TEACHER')).toEqual({
      isAdmin: false,
      isTeacher: true,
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

  it('treats empty role field as missing so first admin login can seed roles doc', () => {
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, {})).toBe(true);
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: '' })).toBe(true);
  });

  it('does not bootstrap when a non-empty role string exists (even if invalid after parse)', () => {
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: '   ' })).toBe(false);
    expect(shouldBootstrapAdminRole(BOOTSTRAP_ADMIN_EMAIL, { role: 'SUPERADMIN' })).toBe(false);
  });
});

describe('resolveEffectiveRole', () => {
  it('falls back to TEACHER when no staff role', () => {
    expect(resolveEffectiveRole(undefined, false)).toBe('TEACHER');
    expect(resolveEffectiveRole(undefined, true)).toBe('ADMIN');
  });

  it('prefers explicit staff appRole over isAdmin fallback (avoids stale admin flag)', () => {
    expect(resolveEffectiveRole('TEACHER', true)).toBe('TEACHER');
    expect(resolveEffectiveRole('ATTENDANCE_OFFICER', true)).toBe('ATTENDANCE_OFFICER');
  });
});

describe('navigation access', () => {
  it('restricts students page to admin and teacher leader', () => {
    const allowed = ['ADMIN', 'TEACHER_LEADER'];
    expect(isRoleAllowedForNav('ADMIN', allowed)).toBe(true);
    expect(isRoleAllowedForNav('TEACHER', allowed)).toBe(false);
  });

  it('returns Arabic labels for every whitelisted app role', () => {
    expect(getRoleLabel('ADMIN')).toBe('مدير نظام');
    expect(getRoleLabel('TEACHER')).toBe('معلم');
    expect(getRoleLabel('TEACHER_LEADER')).toBe('رائد نشاط / رئيس قسم');
    expect(getRoleLabel('ATTENDANCE_OFFICER')).toBe('مسؤول غياب');
    expect(getRoleLabel('SUPERVISOR')).toBe('مشرف');
    expect(getRoleLabel('UNKNOWN')).toBe('موظف');
  });
});