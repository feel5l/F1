import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const gitignoreSrc = readFileSync(resolve(__dirname, '../../.gitignore'), 'utf8');

describe('repository secrets guard (.gitignore)', () => {
  it('ignores local env files while allowing the documented .env.example template', () => {
    expect(gitignoreSrc).toMatch(/\.env\*/);
    expect(gitignoreSrc).toMatch(/!\.env\.example/);
  });

  it('ignores build artefacts that must not be committed', () => {
    expect(gitignoreSrc).toContain('node_modules/');
    expect(gitignoreSrc).toContain('dist/');
  });
});