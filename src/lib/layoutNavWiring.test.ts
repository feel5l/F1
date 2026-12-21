import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { SMOKE_PROTECTED_ROUTES } from './smokeProtectedRoutes';
import { isRoleAllowedForNav, resolveEffectiveRole } from './roleAccess';

const layoutSrc = readFileSync(resolve(__dirname, '../components/Layout.tsx'), 'utf8');

describe('Layout navigation wiring (roleAccess + route parity)', () => {
  it('derives visible nav from resolveEffectiveRole and isRoleAllowedForNav', () => {
    expect(layoutSrc).toContain("from '../lib/roleAccess'");
    expect(layoutSrc).toMatch(/resolveEffectiveRole\(staffMember\?\.appRole,\s*isAdmin\)/);
    expect(layoutSrc).toMatch(/isRoleAllowedForNav\(currentRole,\s*item\.roles\)/);
    expect(layoutSrc).toContain('getRoleLabel(currentRole)');
  });

  it('registers nav paths for every smoke-protected route plus dashboard', () => {
    const navPaths = [...layoutSrc.matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]);
    expect(navPaths).toContain('/');
    for (const route of SMOKE_PROTECTED_ROUTES) {
      expect(navPaths).toContain(route);
    }
  });

  it('restricts classes admin route to ADMIN only in nav config', () => {
    const classesNav = layoutSrc.match(
      /\{ name: 'إدارة الفصول'[\s\S]*?roles: \[([^\]]+)\] \}/
    );
    expect(classesNav).not.toBeNull();
    expect(classesNav![1]).toBe("'ADMIN'");
  });

  it('uses Base UI SheetTrigger render prop for mobile nav (merged password-reset layout work)', () => {
    expect(layoutSrc).toContain('<Sheet>');
    expect(layoutSrc).toMatch(/<SheetTrigger render=\{/);
    expect(layoutSrc).toContain('<SheetContent side="right"');
    expect(layoutSrc).toMatch(/<SheetContent[\s\S]*<SidebarContent \/>/);
  });

  it('signs out through Firebase and returns to login route', () => {
    expect(layoutSrc).toMatch(/const handleLogout[\s\S]*auth\.signOut\(\)/);
    expect(layoutSrc).toMatch(/navigate\('\/login'\)/);
    expect(layoutSrc).toMatch(/onClick=\{handleLogout\}/);
  });
});

describe('Layout nav role matrix (regression guards)', () => {
  const studentsNavRoles = ['ADMIN', 'TEACHER_LEADER'] as const;
  const staffNavRoles = ['ADMIN', 'SUPERVISOR'] as const;

  it('hides students management from plain teachers', () => {
    const role = resolveEffectiveRole('TEACHER', false);
    expect(isRoleAllowedForNav(role, studentsNavRoles)).toBe(false);
    expect(isRoleAllowedForNav(resolveEffectiveRole('TEACHER_LEADER', false), studentsNavRoles)).toBe(
      true
    );
  });

  it('allows supervisors staff list but not class administration', () => {
    const supervisor = resolveEffectiveRole('SUPERVISOR', false);
    expect(isRoleAllowedForNav(supervisor, staffNavRoles)).toBe(true);
    expect(isRoleAllowedForNav(supervisor, ['ADMIN'])).toBe(false);
  });
});