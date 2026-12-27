import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const layoutSrc = readFileSync(resolve(__dirname, '../components/Layout.tsx'), 'utf8');

describe('Layout navigation wiring (RBAC)', () => {
  it('filters nav items through shared roleAccess helpers', () => {
    expect(layoutSrc).toContain("from '../lib/roleAccess'");
    expect(layoutSrc).toContain('resolveEffectiveRole(staffMember?.appRole, isAdmin)');
    expect(layoutSrc).toContain('isRoleAllowedForNav(currentRole, item.roles)');
    expect(layoutSrc).toContain('getRoleLabel(currentRole)');
  });

  it('keeps classes admin-only and staff limited to admin/supervisor', () => {
    expect(layoutSrc).toMatch(/path: '\/classes'[\s\S]*roles: \['ADMIN'\]/);
    expect(layoutSrc).toMatch(/path: '\/staff'[\s\S]*roles: \['ADMIN', 'SUPERVISOR'\]/);
  });

  it('returns to /login after sign-out', () => {
    expect(layoutSrc).toMatch(/auth\.signOut\(\)[\s\S]*navigate\('\/login'\)/);
  });

  it('keeps mobile navigation on Base UI SheetTrigger render slots', () => {
    expect(layoutSrc).toContain('<Sheet>');
    expect(layoutSrc).toMatch(/<SheetTrigger render=\{/);
    expect(layoutSrc).toContain('<SheetContent side="right"');
    expect(layoutSrc).toContain('<SidebarContent />');
  });
});