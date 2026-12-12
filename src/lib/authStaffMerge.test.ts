import { describe, it, expect } from 'vitest';
import {
  mergeStaffWithRoleDoc,
  buildStaffFallbackFromRole,
  buildRoleDataForAuthMerge,
  resolveStaffMemberAfterAuth,
} from './authStaffMerge';
import type { StaffMember } from '../types';

const baseStaff: StaffMember = {
  id: 'st1',
  fullName: 'معلم',
  nationalId: '1',
  phone: '05',
  role: 'معلم',
  appRole: 'TEACHER',
  specialization: 'رياضيات',
  email: 't@school.com',
};

describe('buildRoleDataForAuthMerge', () => {
  it('passes validated role when Firestore value is whitelisted', () => {
    expect(buildRoleDataForAuthMerge({ role: 'ADMIN' })).toEqual({ role: 'ADMIN' });
  });

  it('keeps original roleData when value is invalid so merge can still ignore it', () => {
    expect(buildRoleDataForAuthMerge({ role: 'SUPERADMIN' })).toEqual({ role: 'SUPERADMIN' });
    expect(buildRoleDataForAuthMerge(null)).toBeNull();
  });

  it('trims and accepts spaced roles from Firestore', () => {
    expect(buildRoleDataForAuthMerge({ role: '  TEACHER  ' })).toEqual({ role: 'TEACHER' });
  });
});

describe('mergeStaffWithRoleDoc', () => {
  it('overrides appRole when roles document has role', () => {
    expect(mergeStaffWithRoleDoc(baseStaff, { role: 'ADMIN' }).appRole).toBe('ADMIN');
  });

  it('keeps staff when roles doc is empty', () => {
    expect(mergeStaffWithRoleDoc(baseStaff, null).appRole).toBe('TEACHER');
  });

  it('ignores blank role strings and keeps staff appRole', () => {
    expect(mergeStaffWithRoleDoc(baseStaff, { role: '   ' }).appRole).toBe('TEACHER');
  });

  it('ignores invalid role values from Firestore', () => {
    expect(mergeStaffWithRoleDoc(baseStaff, { role: 'SUPERADMIN' }).appRole).toBe('TEACHER');
  });

  it('treats roles/{email} as source of truth for privilege changes', () => {
    const adminStaff = { ...baseStaff, appRole: 'ADMIN' as const };
    expect(mergeStaffWithRoleDoc(adminStaff, { role: 'TEACHER' }).appRole).toBe('TEACHER');
    expect(mergeStaffWithRoleDoc(baseStaff, { role: 'ADMIN' }).appRole).toBe('ADMIN');
  });
});

describe('resolveStaffMemberAfterAuth', () => {
  it('returns merged staff when staff doc exists', () => {
    const resolved = resolveStaffMemberAfterAuth(baseStaff, { role: 'SUPERVISOR' }, 't@school.com', 'X');
    expect(resolved?.appRole).toBe('SUPERVISOR');
    expect(resolved?.fullName).toBe('معلم');
  });

  it('builds fallback staff from roles only', () => {
    const resolved = resolveStaffMemberAfterAuth(null, { role: 'ATTENDANCE_OFFICER' }, 'a@school.com', null);
    expect(resolved?.appRole).toBe('ATTENDANCE_OFFICER');
    expect(resolved?.fullName).toBe('مستخدم جديد');
  });

  it('returns null when neither staff nor role exists', () => {
    expect(resolveStaffMemberAfterAuth(null, null, 'x@school.com', 'X')).toBeNull();
  });

  it('does not synthesize staff from blank or invalid roles doc alone', () => {
    expect(resolveStaffMemberAfterAuth(null, { role: '' }, 'x@school.com', 'X')).toBeNull();
    expect(resolveStaffMemberAfterAuth(null, { role: 'admin' }, 'x@school.com', 'X')).toBeNull();
  });
});

describe('buildRoleDataForAuthMerge with empty role field', () => {
  it('passes through roleData when role key is absent or empty after trim', () => {
    expect(buildRoleDataForAuthMerge({})).toEqual({});
    expect(buildRoleDataForAuthMerge({ role: '' })).toEqual({ role: '' });
  });
});

describe('buildStaffFallbackFromRole', () => {
  it('uses display name when provided', () => {
    expect(buildStaffFallbackFromRole('e@x.com', 'علي', 'TEACHER').fullName).toBe('علي');
  });

  it('provides empty nationalId until a full staff record is created', () => {
    const fallback = buildStaffFallbackFromRole('user@ghiabi.com', null, 'TEACHER_LEADER');
    expect(fallback.nationalId).toBe('');
    expect(fallback.email).toBe('user@ghiabi.com');
    expect(fallback.appRole).toBe('TEACHER_LEADER');
  });
});