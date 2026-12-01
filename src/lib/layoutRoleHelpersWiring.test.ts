import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { LAYOUT_NAV_ITEMS } from './layoutNav';

describe('Layout.tsx RBAC helper wiring', () => {
  const layout = readFileSync(resolve(__dirname, '../components/Layout.tsx'), 'utf8');

  it('resolves nav role and labels via shared roleAccess helpers', () => {
    expect(layout).toMatch(/resolveEffectiveRole/);
    expect(layout).toMatch(/isRoleAllowedForNav/);
    expect(layout).toMatch(/getRoleLabel/);
    expect(layout).not.toMatch(/switch \(role\)/);
  });

  it('keeps per-path role allow-lists aligned with LAYOUT_NAV_ITEMS', () => {
    for (const item of LAYOUT_NAV_ITEMS) {
      const rolesLiteral = item.roles.map((r) => `'${r}'`).join(', ');
      expect(layout).toContain(`path: '${item.path}'`);
      expect(layout).toContain(rolesLiteral);
    }
  });
});