import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const mainSrc = readFileSync(resolve(__dirname, '../main.tsx'), 'utf8');
const authSrc = readFileSync(resolve(__dirname, 'AuthContext.tsx'), 'utf8');
const appSrc = readFileSync(resolve(__dirname, '../App.tsx'), 'utf8');

describe('Auth shell wiring (bootstrap gate before protected routes)', () => {
  it('wraps the router tree in AuthProvider from main.tsx', () => {
    expect(mainSrc).toContain("import { AuthProvider } from './lib/AuthContext'");
    expect(mainSrc).toMatch(/<BrowserRouter>[\s\S]*<AuthProvider>[\s\S]*<App \/>/);
    expect(mainSrc).toMatch(/<Toaster dir="rtl"/);
  });

  it('blocks App children until Firebase auth state resolves', () => {
    expect(authSrc).toMatch(/\{!loading && children\}/);
    expect(authSrc).toContain('onAuthStateChanged');
  });

  it('keeps App from rendering routes while auth is still loading', () => {
    expect(appSrc).toMatch(/const \{ user, loading \} = useAuth\(\)/);
    expect(appSrc).toMatch(/if \(loading\) return null/);
    expect(appSrc).toContain('!user ? <Login /> : <Navigate to="/" />');
    expect(appSrc).toMatch(/user \? \([\s\S]*<Layout>/);
  });
});