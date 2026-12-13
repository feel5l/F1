import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OperationType } from './firestoreErrorInfo';

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(() => ({})),
}));

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(() => ({
    currentUser: {
      uid: 'user-1',
      email: 'teacher@ghiabi.com',
      emailVerified: true,
      isAnonymous: false,
      tenantId: null,
    },
  })),
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  doc: vi.fn(),
  getDocFromServer: vi.fn().mockRejectedValue(new Error('offline')),
}));

vi.mock('../../firebase-applet-config.json', () => ({
  default: { firestoreDatabaseId: 'test-db' },
}));

import { handleFirestoreError } from './firebase';

describe('handleFirestoreError', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('throws a JSON payload with operation metadata for write failures', () => {
    expect(() =>
      handleFirestoreError(new Error('permission denied'), OperationType.WRITE, 'attendanceLogs')
    ).toThrow();

    try {
      handleFirestoreError(new Error('permission denied'), OperationType.WRITE, 'attendanceLogs');
    } catch (thrown) {
      expect(thrown).toBeInstanceOf(Error);
      const parsed = JSON.parse((thrown as Error).message);
      expect(parsed).toMatchObject({
        error: 'permission denied',
        operationType: OperationType.WRITE,
        path: 'attendanceLogs',
        authInfo: { email: 'teacher@ghiabi.com', userId: 'user-1' },
      });
    }
  });
});