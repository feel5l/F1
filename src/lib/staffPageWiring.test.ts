import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const staffSrc = readFileSync(resolve(__dirname, '../pages/Staff.tsx'), 'utf8');

describe('Staff page wiring (RBAC role edits + roles collection sync)', () => {
  it('filters the table via shared filterStaffList helper', () => {
    expect(staffSrc).toContain('filterStaffList');
    expect(staffSrc).toMatch(/filterStaffList\(staff,\s*searchTerm\)/);
  });

  it('syncs appRole to staff and roles/{email} for Firestore rules', () => {
    expect(staffSrc).toMatch(/updateDoc\(memberRef,\s*\{\s*appRole:\s*newRole/);
    expect(staffSrc).toMatch(/doc\(db,\s*'roles',\s*editingMember\.email\)/);
    expect(staffSrc).toMatch(/setDoc\(roleRef,\s*\{[\s\S]*role:\s*newRole/);
  });

  it('requires a selected role before persisting changes', () => {
    expect(staffSrc).toMatch(
      /if \(!editingMember \|\| !newRole\) return;/
    );
  });

  it('limits role management UI to admins only', () => {
    expect(staffSrc).toContain('const { isAdmin } = useAuth()');
    expect(staffSrc).toMatch(/\{isAdmin && <TableHead className="text-center/);
    expect(staffSrc).toMatch(/\{isAdmin && \([\s\S]*setEditingMember\(member\)/);
  });
});