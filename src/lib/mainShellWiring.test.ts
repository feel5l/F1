import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const mainSrc = readFileSync(resolve(__dirname, '../main.tsx'), 'utf8');
const authSrc = readFileSync(resolve(__dirname, 'AuthContext.tsx'), 'utf8');
const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');

describe('App shell wiring (AuthProvider + routing + loading gates)', () => {
  it('wraps the router and app in AuthProvider from main.tsx', () => {
    expect(mainSrc).toContain("import { AuthProvider } from './lib/AuthContext'");
    expect(mainSrc).toMatch(/<BrowserRouter>[\s\S]*<AuthProvider>[\s\S]*<App \/>/);
    expect(mainSrc).toMatch(/<Toaster dir="rtl"/);
  });

  it('blocks protected routes until AuthContext finishes loading', () => {
    expect(authSrc).toMatch(/\{!loading && children\}/);
    expect(appSrc).toMatch(/if \(loading\) return null/);
    expect(appSrc).toContain('!user ? <Login /> : <Navigate to="/" />');
    expect(appSrc).toMatch(/user \? \([\s\S]*<Layout>/);
  });
});