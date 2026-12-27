import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const staffSrc = readFileSync(resolve(__dirname, '../pages/Staff.tsx'), 'utf8');

describe('Staff page wiring (roles collection sync)', () => {
  it('writes appRole to staff and mirrors role into roles/{email} for rules', () => {
    expect(staffSrc).toMatch(/doc\(db, 'roles', editingMember\.email\)/);
    expect(staffSrc).toMatch(/setDoc\(roleRef/);
    expect(staffSrc).toMatch(/appRole: newRole/);
  });

  it('limits role edits to admins in the staff table UI', () => {
    expect(staffSrc).toContain('useAuth');
    expect(staffSrc).toMatch(/\{isAdmin && <TableHead/);
    expect(staffSrc).toMatch(/\{isAdmin && \(/);
  });
});