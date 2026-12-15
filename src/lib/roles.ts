import type { AppRole, Class, StaffMember } from '../types';

/** Must stay aligned with firestore.rules `isBootstrapAdminEmail`. */
export const BOOTSTRAP_ADMIN_EMAIL = 'alzaem3000@gmail.com';

export function isBootstrapAdminEmail(email: string | null | undefined): boolean {
  return email === BOOTSTRAP_ADMIN_EMAIL;
}

export function deriveAuthFlags(appRole: AppRole | undefined) {
  return {
    isAdmin: appRole === 'ADMIN',
    isTeacher: appRole === 'TEACHER' || appRole === 'TEACHER_LEADER',
    isSupervisor: appRole === 'SUPERVISOR',
  };
}

export function canViewAllClasses(isAdmin: boolean, appRole: AppRole | undefined): boolean {
  return (
    isAdmin ||
    appRole === 'ATTENDANCE_OFFICER' ||
    appRole === 'TEACHER_LEADER' ||
    appRole === 'SUPERVISOR'
  );
}

export function filterClassesForTeacher<T extends Pick<Class, 'teacherEmail'>>(
  classes: T[],
  teacherEmail: string | undefined,
  seeAll: boolean
): T[] {
  if (seeAll) return classes;
  return classes.filter((c) => c.teacherEmail === teacherEmail);
}

export function applyRoleFromCollection(
  staff: StaffMember,
  roleFromRolesCollection: AppRole | null | undefined
): StaffMember {
  if (roleFromRolesCollection) {
    return { ...staff, appRole: roleFromRolesCollection };
  }
  return staff;
}

export function staffFromRoleFallback(
  displayName: string | null,
  email: string,
  role: AppRole
): StaffMember {
  return {
    fullName: displayName || 'مستخدم جديد',
    email,
    phone: '',
    nationalId: '',
    role: 'موظف',
    appRole: role,
    specialization: '',
  };
}

export function needsBootstrapAdminRole(
  email: string | null | undefined,
  roleData: { role?: AppRole } | null
): boolean {
  return isBootstrapAdminEmail(email) && !roleData?.role;
}