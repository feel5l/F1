/** Firebase Auth error codes that should trigger Google sign-in redirect instead of popup. */
export const GOOGLE_POPUP_FALLBACK_ERROR_CODES = [
  'auth/popup-blocked',
  'auth/popup-closed-by-user',
] as const;

export function shouldUseGoogleRedirectFallback(
  errorCode: string | null | undefined
): boolean {
  if (!errorCode) return false;
  return (GOOGLE_POPUP_FALLBACK_ERROR_CODES as readonly string[]).includes(errorCode);
}