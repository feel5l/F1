import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const layoutSrc = readFileSync(resolve(__dirname, '../components/Layout.tsx'), 'utf8');

describe('Layout navigation wiring (RBAC-filtered sidebar)', () => {
  it('resolves effective role and filters nav via roleAccess helpers', () => {
    expect(layoutSrc).toContain('resolveEffectiveRole');
    expect(layoutSrc).toContain('isRoleAllowedForNav');
    expect(layoutSrc).toMatch(
      /navItems\.filter\(\(item\) =>\s*isRoleAllowedForNav\(currentRole,\s*item\.roles\)/
    );
    expect(layoutSrc).toMatch(
      /const currentRole = resolveEffectiveRole\(staffMember\?\.appRole,\s*isAdmin\)/
    );
  });

  it('shows human-readable role label in the shell', () => {
    expect(layoutSrc).toContain('getRoleLabel');
    expect(layoutSrc).toMatch(/getRoleLabel\(currentRole\)/);
  });

  it('registers every nav path as an authenticated App route', () => {
    const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');
    const paths = [...layoutSrc.matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]);
    for (const path of paths) {
      expect(appSrc).toContain(`path="${path}"`);
    }
  });

  it('keeps mobile SheetTrigger as a render prop (avoids nested interactive bugs)', () => {
    expect(layoutSrc).toMatch(/<SheetTrigger render=\{/);
  });
});