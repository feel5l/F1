import type { AppRole } from '../types';

export type NavItemDef = {
  name: string;
  path: string;
  roles: AppRole[];
};

export const NAV_ITEMS: NavItemDef[] = [
  {
    name: 'لوحة التحكم',
    path: '/',
    roles: ['ADMIN', 'TEACHER', 'TEACHER_LEADER', 'ATTENDANCE_OFFICER', 'SUPERVISOR'],
  },
  { name: 'إدارة الطلاب', path: '/students', roles: ['ADMIN', 'TEACHER_LEADER'] },
  { name: 'الهيئة التعليمية', path: '/staff', roles: ['ADMIN', 'SUPERVISOR'] },
  { name: 'إدارة الفصول', path: '/classes', roles: ['ADMIN'] },
  {
    name: 'تحضير اليوم',
    path: '/attendance',
    roles: ['ADMIN', 'TEACHER', 'TEACHER_LEADER', 'ATTENDANCE_OFFICER'],
  },
  { name: 'سجل الغياب', path: '/logs', roles: ['ADMIN', 'ATTENDANCE_OFFICER', 'TEACHER_LEADER'] },
  { name: 'التقارير', path: '/reports', roles: ['ADMIN', 'SUPERVISOR', 'TEACHER_LEADER'] },
];

export function resolveNavRole(
  appRole: AppRole | undefined,
  isAdmin: boolean
): AppRole | 'TEACHER' {
  return appRole ?? (isAdmin ? 'ADMIN' : 'TEACHER');
}

export function getRoleLabel(role: string): string {
  switch (role) {
    case 'ADMIN':
      return 'مدير نظام';
    case 'TEACHER':
      return 'معلم';
    case 'TEACHER_LEADER':
      return 'رائد نشاط / رئيس قسم';
    case 'ATTENDANCE_OFFICER':
      return 'مسؤول غياب';
    case 'SUPERVISOR':
      return 'مشرف';
    default:
      return 'موظف';
  }
}

export function filterNavItemsForRole(role: string): NavItemDef[] {
  return NAV_ITEMS.filter((item) => item.roles.includes(role as AppRole));
}