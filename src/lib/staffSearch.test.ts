import { describe, it, expect } from 'vitest';
import type { StaffMember } from '../types';
import { filterStaffBySearchTerm } from './staffSearch';

describe('filterStaffBySearchTerm', () => {
  const staff: StaffMember[] = [
    {
      fullName: 'أحمد علي',
      role: 'معلم',
      nationalId: '1020304050',
      phone: '',
      specialization: '',
      email: 'a@school.com',
    },
    {
      fullName: 'سارة محمد',
      role: 'إداري',
      nationalId: '9988776655',
      phone: '',
      specialization: '',
      email: 's@school.com',
    },
  ];

  it('returns all staff when search is empty', () => {
    expect(filterStaffBySearchTerm(staff, '')).toHaveLength(2);
    expect(filterStaffBySearchTerm(staff, '   ')).toHaveLength(2);
  });

  it('matches Arabic name case-insensitively', () => {
    expect(filterStaffBySearchTerm(staff, 'أحمد')).toHaveLength(1);
  });

  it('matches role label', () => {
    expect(filterStaffBySearchTerm(staff, 'إداري')).toHaveLength(1);
  });

  it('matches national ID with exact digits (no lowercasing)', () => {
    expect(filterStaffBySearchTerm(staff, '102030')).toHaveLength(1);
    expect(filterStaffBySearchTerm(staff, '102030')).toEqual([staff[0]]);
  });
});