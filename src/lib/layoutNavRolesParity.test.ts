import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';
import { LAYOUT_NAV_ITEMS } from './layoutNav';

/**
 * Ensures Layout.tsx role allow-lists match layoutNav exactly (RBAC drift guard).
 */
describe('Layout.tsx nav role parity with LAYOUT_NAV_ITEMS', () => {
  const layout = readFileSync(resolve(__dirname, '../components/Layout.tsx'), 'utf8');

  it('mirrors roles arrays per path (not just loose substring checks)', () => {
    for (const item of LAYOUT_NAV_ITEMS) {
      const pattern = new RegExp(
        `path: '${item.path.replace(/'/g, "\\'")}'[\\s\\S]*?roles: \\[([^\\]]+)\\]`
      );
      const match = layout.match(pattern);
      expect(match, `missing nav block for ${item.path}`).not.toBeNull();
      const rolesInLayout = [...match![1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
      expect(rolesInLayout.sort()).toEqual([...item.roles].sort());
    }
  });
});