import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const staffSrc = readFileSync(resolve(__dirname, '../pages/Staff.tsx'), 'utf8');

describe('Staff page wiring (search + admin role sync)', () => {
  it('filters the table via filterStaffList', () => {
    expect(staffSrc).toContain("from '../lib/staffListFilter'");
    expect(staffSrc).toMatch(/filterStaffList\(staff,\s*searchTerm\)/);
  });

  it('syncs staff.appRole to roles/{email} for Firestore rules', () => {
    expect(staffSrc).toMatch(/doc\(db,\s*'roles',\s*editingMember\.email\)/);
    expect(staffSrc).toMatch(/setDoc\(roleRef,\s*\{[\s\S]*role:\s*newRole/);
    expect(staffSrc).toMatch(/updateDoc\(memberRef,\s*\{[\s\S]*appRole:\s*newRole/);
  });

  it('gates role edit UI behind isAdmin', () => {
    expect(staffSrc).toMatch(/\{isAdmin && <TableHead/);
    expect(staffSrc).toMatch(/\{isAdmin && \([\s\S]*setEditingMember\(member\)/);
    expect(staffSrc).toMatch(/if \(!editingMember \|\| !newRole\) return;/);
  });
});