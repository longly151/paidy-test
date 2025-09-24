import { create } from 'zustand';
import * as LocalAuthentication from 'expo-local-authentication';
import i18next from 'i18next';

export type BiometricSupport = {
  isAvailable: boolean;
  supportedTypes: LocalAuthentication.AuthenticationType[];
  hasHardware: boolean;
  isEnrolled: boolean;
};

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  hasLocalAuthentication: boolean;
  authenticate: () => Promise<boolean>;
  checkLocalAuthentication: () => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>(set => ({
  isAuthenticated: false,
  isLoading: false,
  error: null,
  hasLocalAuthentication: false,
  checkLocalAuthentication: async () => {
    try {
      const enrolledLevelAsync =
        await LocalAuthentication.getEnrolledLevelAsync();
      const hasAuth =
        enrolledLevelAsync !== LocalAuthentication.SecurityLevel.NONE;

      set({ hasLocalAuthentication: hasAuth });
      return hasAuth;
    } catch (error) {
      set({ hasLocalAuthentication: false });
      return false;
    }
  },
  authenticate: async () => {
    set({ isLoading: true, error: null });

    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: i18next.t('auth.authenticateToAccessTheApp'),
        cancelLabel: i18next.t('common.cancel'),
        disableDeviceFallback: false,
        fallbackLabel: i18next.t('auth.usePasscode'),
      });

      if (result.success) {
        set({ isAuthenticated: true, isLoading: false });
        return true;
      } else {
        const errorMessage =
          result.error === 'user_cancel'
            ? i18next.t('auth.cancelledAuthentication')
            : i18next.t('auth.failedAuthentication');
        set({ error: errorMessage, isLoading: false });
        return false;
      }
    } catch (error) {
      set({
        error: i18next.t('auth.errorAuthentication'),
        isLoading: false,
      });
      return false;
    }
  },
  logout: () => {
    set({ isAuthenticated: false, error: null });
  },
}));

export default useAuthStore;
