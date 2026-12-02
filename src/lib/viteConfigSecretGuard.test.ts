import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

/** Regression guard for fix/security — client bundle must not embed API keys via Vite define/loadEnv. */
describe('vite.config.ts secret injection guard', () => {
  const viteConfig = readFileSync(resolve(__dirname, '../../vite.config.ts'), 'utf8');

  it('does not call loadEnv or inject GEMINI_API_KEY into define', () => {
    expect(viteConfig).not.toMatch(/loadEnv/);
    expect(viteConfig).not.toMatch(/GEMINI_API_KEY/);
    expect(viteConfig).not.toMatch(/define:\s*\{/);
  });

  it('uses a plain defineConfig factory without reading dotenv into the client', () => {
    expect(viteConfig).toMatch(/defineConfig\(\(\)\s*=>\s*\(/);
  });
});