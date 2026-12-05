import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/** Regression guard: CI must run the same targets this automation relies on. */
describe('GitHub Actions CI wiring', () => {
  const ci = readFileSync(resolve(__dirname, '../../.github/workflows/ci.yml'), 'utf8');

  it('runs lint, build, and unit tests on main pushes and pull requests', () => {
    expect(ci).toMatch(/npm run lint/);
    expect(ci).toMatch(/npm run build/);
    expect(ci).toMatch(/npm test/);
    expect(ci).toMatch(/branches:\s*\[\s*main/);
    expect(ci).toMatch(/pull_request:/);
  });

  it('installs dependencies with npm ci for reproducible runs', () => {
    expect(ci).toMatch(/npm ci/);
    expect(ci).toMatch(/cache:\s*'npm'/);
  });
});