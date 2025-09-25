/**
 * @format
 */

import { act, renderHook } from '@testing-library/react-native';
import { useAuthStore } from '../../../src/containers/store/auth';
import * as LocalAuthentication from 'expo-local-authentication';

// Mock i18next
jest.mock('i18next', () => ({
  t: (key: string) => key,
}));

describe('Auth Store', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset the store before each test
    const { result } = renderHook(() => useAuthStore());
    act(() => {
      result.current.logout();
    });
  });

  it('initializes with default state', () => {
    const { result } = renderHook(() => useAuthStore());

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
    expect(result.current.hasLocalAuthentication).toBe(false);
  });

  it('checks local authentication availability - available', async () => {
    const mockGetEnrolledLevelAsync = jest.spyOn(
      LocalAuthentication,
      'getEnrolledLevelAsync',
    );
    mockGetEnrolledLevelAsync.mockResolvedValue(
      LocalAuthentication.SecurityLevel.BIOMETRIC_STRONG,
    );

    const { result } = renderHook(() => useAuthStore());

    let hasAuth;
    await act(async () => {
      hasAuth = await result.current.checkLocalAuthentication();
    });

    expect(hasAuth).toBe(true);
    expect(result.current.hasLocalAuthentication).toBe(true);
    expect(mockGetEnrolledLevelAsync).toHaveBeenCalled();
  });

  it('checks local authentication availability - not available', async () => {
    const mockGetEnrolledLevelAsync = jest.spyOn(
      LocalAuthentication,
      'getEnrolledLevelAsync',
    );
    mockGetEnrolledLevelAsync.mockResolvedValue(
      LocalAuthentication.SecurityLevel.NONE,
    );

    const { result } = renderHook(() => useAuthStore());

    let hasAuth;
    await act(async () => {
      hasAuth = await result.current.checkLocalAuthentication();
    });

    expect(hasAuth).toBe(false);
    expect(result.current.hasLocalAuthentication).toBe(false);
  });

  it('handles error when checking local authentication', async () => {
    const mockGetEnrolledLevelAsync = jest.spyOn(
      LocalAuthentication,
      'getEnrolledLevelAsync',
    );
    mockGetEnrolledLevelAsync.mockRejectedValue(new Error('Test error'));

    const { result } = renderHook(() => useAuthStore());

    let hasAuth;
    await act(async () => {
      hasAuth = await result.current.checkLocalAuthentication();
    });

    expect(hasAuth).toBe(false);
    expect(result.current.hasLocalAuthentication).toBe(false);
  });

  it('authenticates successfully', async () => {
    const mockAuthenticateAsync = jest.spyOn(
      LocalAuthentication,
      'authenticateAsync',
    );
    mockAuthenticateAsync.mockResolvedValue({ success: true });

    const { result } = renderHook(() => useAuthStore());

    let authResult;
    await act(async () => {
      authResult = await result.current.authenticate();
    });

    expect(authResult).toBe(true);
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('handles authentication failure', async () => {
    const mockAuthenticateAsync = jest.spyOn(
      LocalAuthentication,
      'authenticateAsync',
    );
    mockAuthenticateAsync.mockResolvedValue({
      success: false,
      error: 'authentication_failed',
    });

    const { result } = renderHook(() => useAuthStore());

    let authResult;
    await act(async () => {
      authResult = await result.current.authenticate();
    });

    expect(authResult).toBe(false);
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe('auth.failedAuthentication');
  });

  it('handles user cancellation', async () => {
    const mockAuthenticateAsync = jest.spyOn(
      LocalAuthentication,
      'authenticateAsync',
    );
    mockAuthenticateAsync.mockResolvedValue({
      success: false,
      error: 'user_cancel',
    });

    const { result } = renderHook(() => useAuthStore());

    let authResult;
    await act(async () => {
      authResult = await result.current.authenticate();
    });

    expect(authResult).toBe(false);
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.error).toBe('auth.cancelledAuthentication');
  });

  it('handles authentication error/exception', async () => {
    const mockAuthenticateAsync = jest.spyOn(
      LocalAuthentication,
      'authenticateAsync',
    );
    mockAuthenticateAsync.mockRejectedValue(new Error('Test error'));

    const { result } = renderHook(() => useAuthStore());

    let authResult;
    await act(async () => {
      authResult = await result.current.authenticate();
    });

    expect(authResult).toBe(false);
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.error).toBe('auth.errorAuthentication');
  });

  it('logs out successfully', () => {
    const { result } = renderHook(() => useAuthStore());

    // First authenticate
    act(() => {
      result.current.isAuthenticated = true;
      result.current.error = 'Some error';
    });

    act(() => {
      result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('sets loading state during authentication', async () => {
    const mockAuthenticateAsync = jest.spyOn(
      LocalAuthentication,
      'authenticateAsync',
    );

    // Create a promise that we can control
    let resolveAuth: (
      value: LocalAuthentication.LocalAuthenticationResult,
    ) => void;
    const authPromise =
      new Promise<LocalAuthentication.LocalAuthenticationResult>(resolve => {
        resolveAuth = resolve;
      });
    mockAuthenticateAsync.mockReturnValue(authPromise);

    const { result } = renderHook(() => useAuthStore());

    // Start authentication without awaiting
    let authPromise2: Promise<boolean>;
    act(() => {
      authPromise2 = result.current.authenticate();
    });

    // Check loading state is true immediately after starting
    expect(result.current.isLoading).toBe(true);

    // Resolve the authentication
    act(() => {
      resolveAuth!({ success: true });
    });

    // Wait for the authentication to complete
    await act(async () => {
      await authPromise2!;
    });

    // Check loading state is false after completion
    expect(result.current.isLoading).toBe(false);
  });
});
