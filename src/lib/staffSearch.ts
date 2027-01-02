import type { StaffMember } from '../types';

/** Matches Staff page search: name, job title, or national ID. */
export function filterStaffBySearchTerm(
  staff: StaffMember[],
  searchTerm: string
): StaffMember[] {
  const q = searchTerm.trim().toLowerCase();
  if (!q) return staff;
  return staff.filter(
    (member) =>
      member.fullName.toLowerCase().includes(q) ||
      (member.role ?? '').toLowerCase().includes(q) ||
      member.nationalId.includes(searchTerm.trim())
  );
}