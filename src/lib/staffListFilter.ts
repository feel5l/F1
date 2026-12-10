import type { StaffMember } from '../types';

/** Case-insensitive search across name, display role, and national ID. */
export function filterStaffList(staff: StaffMember[], searchTerm: string): StaffMember[] {
  const normalized = searchTerm.toLowerCase();
  return staff.filter(
    (member) =>
      member.fullName.toLowerCase().includes(normalized) ||
      (member.role || '').toLowerCase().includes(normalized) ||
      member.nationalId.includes(searchTerm)
  );
}