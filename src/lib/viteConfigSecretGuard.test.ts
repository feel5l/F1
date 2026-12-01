import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/** Regression for fix/security (PR #1): secrets must not be injected into the client bundle at build time. */
describe('vite.config.ts client secret guard', () => {
  const viteConfig = readFileSync(resolve(__dirname, '../../vite.config.ts'), 'utf8');

  it('does not define GEMINI_API_KEY or other API keys into the bundle', () => {
    expect(viteConfig).not.toMatch(/GEMINI_API_KEY/);
    expect(viteConfig).not.toMatch(/define:\s*\{/);
    expect(viteConfig).not.toMatch(/process\.env\.[A-Z_]*KEY/);
  });

  it('does not load dotenv for frontend secret passthrough', () => {
    expect(viteConfig).not.toMatch(/dotenv/);
    expect(viteConfig).not.toMatch(/loadEnv/);
  });
});