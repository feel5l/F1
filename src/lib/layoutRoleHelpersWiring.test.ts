import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { LAYOUT_NAV_ITEMS } from './layoutNav';

describe('Layout.tsx role helper wiring', () => {
  const layout = readFileSync(resolve(__dirname, '../components/Layout.tsx'), 'utf8');

  it('uses shared roleAccess helpers for nav filtering and labels', () => {
    expect(layout).toMatch(/resolveEffectiveRole/);
    expect(layout).toMatch(/isRoleAllowedForNav/);
    expect(layout).toMatch(/getRoleLabel/);
    expect(layout).not.toMatch(/const getRoleLabel\s*=/);
  });

  it('keeps nav role allow-lists aligned with LAYOUT_NAV_ITEMS', () => {
    for (const item of LAYOUT_NAV_ITEMS) {
      expect(layout).toContain(`path: '${item.path}'`);
      for (const role of item.roles) {
        expect(layout).toContain(`'${role}'`);
      }
    }
  });
});