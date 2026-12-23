import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockAuthUser = {
  uid: 'uid-test',
  email: 'teacher@ghiabi.com',
  emailVerified: true,
  isAnonymous: false,
  tenantId: null as string | null,
};

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(() => ({})),
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({
    currentUser: mockAuthUser,
  })),
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  doc: vi.fn(),
  getDocFromServer: vi.fn(() => Promise.resolve()),
}));

vi.mock('../../firebase-applet-config.json', () => ({
  default: { firestoreDatabaseId: '(default)' },
}));

describe('handleFirestoreError', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('throws a JSON payload with operation path and current auth snapshot', async () => {
    const { handleFirestoreError, OperationType } = await import('./firebase');

    expect(() =>
      handleFirestoreError(new Error('permission denied'), OperationType.WRITE, 'attendanceLogs')
    ).toThrow();

    try {
      handleFirestoreError(new Error('permission denied'), OperationType.WRITE, 'attendanceLogs');
    } catch (err) {
      const parsed = JSON.parse((err as Error).message);
      expect(parsed).toMatchObject({
        error: 'permission denied',
        operationType: OperationType.WRITE,
        path: 'attendanceLogs',
        authInfo: {
          userId: mockAuthUser.uid,
          email: mockAuthUser.email,
          emailVerified: mockAuthUser.emailVerified,
          isAnonymous: mockAuthUser.isAnonymous,
        },
      });
    }
  });
});