import { describe, it, expect } from 'vitest';
import { filterStaffList } from './staffListFilter';
import type { StaffMember } from '../types';

const sample: StaffMember[] = [
  {
    fullName: 'أحمد العتيبي',
    nationalId: '1020304050',
    phone: '05',
    role: 'معلم',
    appRole: 'TEACHER',
    specialization: 'علوم',
    email: 'a@ghiabi.com',
  },
  {
    fullName: 'سارة القحطاني',
    nationalId: '9988776655',
    phone: '05',
    role: 'مسؤول غياب',
    appRole: 'ATTENDANCE_OFFICER',
    specialization: 'إدارة',
    email: 'b@ghiabi.com',
  },
];

describe('filterStaffList', () => {
  it('returns all staff when search is empty', () => {
    expect(filterStaffList(sample, '')).toHaveLength(2);
  });

  it('matches Arabic name case-insensitively', () => {
    expect(filterStaffList(sample, 'عتيبي')).toHaveLength(1);
    expect(filterStaffList(sample, 'عتيبي')[0].fullName).toContain('أحمد');
  });

  it('matches display role string', () => {
    expect(filterStaffList(sample, 'غياب')).toHaveLength(1);
    expect(filterStaffList(sample, 'غياب')[0].appRole).toBe('ATTENDANCE_OFFICER');
  });

  it('matches national ID with exact digits (no lowercasing)', () => {
    expect(filterStaffList(sample, '102030')).toHaveLength(1);
    expect(filterStaffList(sample, '102030')[0].nationalId).toBe('1020304050');
  });

  it('returns empty when nothing matches', () => {
    expect(filterStaffList(sample, 'غير موجود')).toHaveLength(0);
  });
});