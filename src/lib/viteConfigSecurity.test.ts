import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const viteSrc = readFileSync(resolve(__dirname, '../../vite.config.ts'), 'utf8');
const ciSrc = readFileSync(resolve(__dirname, '../../.github/workflows/ci.yml'), 'utf8');
const netlifySrc = readFileSync(resolve(__dirname, '../../netlify.toml'), 'utf8');
const envExampleSrc = readFileSync(resolve(__dirname, '../../.env.example'), 'utf8');

describe('vite/CI security wiring (merged PR #1 — no client secret injection)', () => {
  it('does not embed API keys or secrets via Vite define', () => {
    expect(viteSrc).not.toMatch(/GEMINI_API_KEY/);
    expect(viteSrc).not.toMatch(/define:\s*\{/);
    expect(viteSrc).not.toMatch(/process\.env\.(GEMINI|API_KEY|SECRET)/i);
  });

  it('builds in CI without passing frontend secrets into npm run build', () => {
    expect(ciSrc).toContain('npm run build');
    expect(ciSrc).not.toMatch(/GEMINI_API_KEY/);
    expect(ciSrc).not.toMatch(/secrets\./);
  });

  it('runs lint and unit tests in CI (merged testing framework — prevents silent test removal)', () => {
    expect(ciSrc).toMatch(/npm run lint/);
    expect(ciSrc).toMatch(/npm test/);
    expect(ciSrc).toContain('npm ci');
  });

  it('builds on Netlify without declaring frontend API secrets in netlify.toml', () => {
    expect(netlifySrc).toMatch(/command = "npm run build"/);
    expect(netlifySrc).not.toMatch(/GEMINI|API_KEY|SECRET/i);
    expect(netlifySrc).not.toMatch(/VITE_/);
  });

  it('keeps Netlify SPA fallback so deep links and smoke protected routes resolve index.html', () => {
    expect(netlifySrc).toMatch(/\[\[redirects\]\]/);
    expect(netlifySrc).toMatch(/from = "\/\*"/);
    expect(netlifySrc).toMatch(/to = "\/index\.html"/);
    expect(netlifySrc).toMatch(/status = 200/);
    expect(netlifySrc).toMatch(/publish = "dist"/);
  });

  it('.env.example documents that frontend must not ship API keys (merged security fix)', () => {
    expect(envExampleSrc).not.toMatch(/GEMINI_API_KEY\s*=/);
    expect(envExampleSrc).not.toMatch(/VITE_.*KEY/i);
    expect(envExampleSrc).toMatch(/لا توجد متغيرات بيئة مطلوبة/);
    expect(envExampleSrc).toMatch(/مفاتيح API/);
  });
});