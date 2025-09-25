/**
 * @format
 */

import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { Linking, Platform, Alert } from 'react-native';
import Login from '@/containers/screens/Auth/Login';
import Navigation from '@/core/utils/Navigation';
import { useAuthStore } from '@/containers/store/auth';

// Mock dependencies
jest.mock('@/core/utils/Navigation', () => ({
  navigate: jest.fn(),
}));

jest.mock('@/containers/store/auth', () => ({
  useAuthStore: jest.fn(),
}));

const mockUseAuthStore = useAuthStore as jest.MockedFunction<
  typeof useAuthStore
>;
const mockNavigate = Navigation.navigate as jest.MockedFunction<
  typeof Navigation.navigate
>;

// Create spies for Linking methods
const mockSendIntent = jest.spyOn(Linking, 'sendIntent');
const mockOpenSettings = jest.spyOn(Linking, 'openSettings');
const mockCanOpenURL = jest.spyOn(Linking, 'canOpenURL');
const mockOpenURL = jest.spyOn(Linking, 'openURL');

// Create spy for Alert
const mockAlert = jest.spyOn(Alert, 'alert');

describe('Login Screen', () => {
  const defaultAuthState = {
    authenticate: jest.fn(),
    isLoading: false,
    error: null,
    isAuthenticated: false,
    hasLocalAuthentication: true,
    checkLocalAuthentication: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseAuthStore.mockReturnValue(defaultAuthState);
    // Set up Platform.OS for Android by default
    Object.defineProperty(Platform, 'OS', {
      get: () => 'android',
      configurable: true,
    });
    // Reset mock implementations
    mockSendIntent.mockReset().mockResolvedValue();
    mockOpenSettings.mockReset().mockResolvedValue();
    mockCanOpenURL.mockReset().mockResolvedValue(true);
    mockOpenURL.mockReset().mockResolvedValue(true);
    mockAlert.mockReset();
  });
  describe('Component rendering', () => {
    it('renders without crashing', () => {
      const { toJSON } = render(<Login />);
      expect(toJSON()).toBeTruthy();
    });

    it('displays main authentication message', () => {
      const { getByText } = render(<Login />);
      expect(getByText('auth.setAuthenticationToProceed')).toBeTruthy();
    });

    it('shows authenticate button when local authentication is available', () => {
      const { getByText } = render(<Login />);
      expect(getByText('auth.authenticate')).toBeTruthy();
    });

    it('shows go to settings button when local authentication is not available', async () => {
      const mockAuthenticate = jest.fn();
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        authenticate: mockAuthenticate,
        hasLocalAuthentication: false,
      });

      const { getByText } = render(<Login />);
      const authButton = getByText('common.goToSettings');
      expect(authButton).toBeTruthy();

      await act(async () => {
        fireEvent.press(authButton);
      });

      expect(mockAuthenticate).not.toHaveBeenCalled();
    });

    it('shows loading state', () => {
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        isLoading: true,
      });

      const { getByText } = render(<Login />);
      expect(getByText('auth.authenticating')).toBeTruthy();
    });

    it('displays error message when error exists', () => {
      const errorMessage = 'Authentication failed';
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        error: errorMessage,
      });

      const { getByText } = render(<Login />);
      expect(getByText(errorMessage)).toBeTruthy();
    });
  });

  describe('Authentication flow', () => {
    it('calls authenticate when button pressed with local authentication available', async () => {
      const mockAuthenticate = jest.fn();
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        authenticate: mockAuthenticate,
        hasLocalAuthentication: true,
      });

      const { getByText } = render(<Login />);
      const authButton = getByText('auth.authenticate');

      await act(async () => {
        fireEvent.press(authButton);
      });

      expect(mockAuthenticate).toHaveBeenCalled();
    });

    it('navigates to MainStack when authenticated', async () => {
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        isAuthenticated: true,
      });

      render(<Login />);

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('MainStack');
      });
    });

    it('shows correct button state when loading', () => {
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        isLoading: true,
      });

      const { getByText } = render(<Login />);
      const button = getByText('auth.authenticating');

      // Button should be rendered with loading text
      expect(button).toBeTruthy();
    });
  });

  describe('Android Security Settings', () => {
    it('calls openSecuritySettings when pressing go to settings button on Android', async () => {
      const mockAuthenticate = jest.fn();
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        authenticate: mockAuthenticate,
        hasLocalAuthentication: false,
      });

      const { getByText } = render(<Login />);
      const settingsButton = getByText('common.goToSettings');
      expect(settingsButton).toBeTruthy();

      await act(async () => {
        fireEvent.press(settingsButton);
      });

      // Should call sendIntent for Android security settings
      await waitFor(() => {
        expect(mockSendIntent).toHaveBeenCalledWith(
          'android.app.action.SET_NEW_PASSWORD',
        );
      });
    });

    it('falls back to openSettings if sendIntent fails on Android', async () => {
      const mockAuthenticate = jest.fn();
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        authenticate: mockAuthenticate,
        hasLocalAuthentication: false,
      });

      // Mock sendIntent to throw an error
      mockSendIntent.mockRejectedValueOnce(new Error('Intent not supported'));

      const { getByText } = render(<Login />);
      const settingsButton = getByText('common.goToSettings');

      await act(async () => {
        fireEvent.press(settingsButton);
      });

      // Should try sendIntent first, then fall back to openSettings
      await waitFor(() => {
        expect(mockSendIntent).toHaveBeenCalledWith(
          'android.app.action.SET_NEW_PASSWORD',
        );
        expect(mockOpenSettings).toHaveBeenCalled();
      });
    });
  });

  describe('iOS Alert Security Settings', () => {
    beforeEach(() => {
      // Set Platform.OS to iOS for these tests
      Object.defineProperty(Platform, 'OS', {
        get: () => 'ios',
        configurable: true,
      });
    });

    it('shows Alert when pressing go to settings button on iOS', async () => {
      const mockAuthenticate = jest.fn();
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        authenticate: mockAuthenticate,
        hasLocalAuthentication: false,
      });

      const { getByText } = render(<Login />);
      const settingsButton = getByText('common.goToSettings');

      await act(async () => {
        fireEvent.press(settingsButton);
      });

      // Should show Alert with proper title and message
      expect(mockAlert).toHaveBeenCalledWith(
        'auth.setAuthenticationToProceed',
        'auth.authenticateInstructionIOS',
        [
          { text: 'common.cancel', style: 'cancel' },
          {
            text: 'common.goToSettings',
            onPress: expect.any(Function),
          },
        ],
      );
    });

    it('falls back to openSettings if canOpenURL returns false on iOS', async () => {
      const mockAuthenticate = jest.fn();
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        authenticate: mockAuthenticate,
        hasLocalAuthentication: false,
      });

      // Mock canOpenURL to return false
      mockCanOpenURL.mockResolvedValue(false);

      // Mock Alert to immediately call the onPress callback of the second button
      mockAlert.mockImplementation((title, message, buttons) => {
        if (buttons && buttons[1] && buttons[1].onPress) {
          buttons[1].onPress();
        }
      });

      const { getByText } = render(<Login />);
      const settingsButton = getByText('common.goToSettings');

      await act(async () => {
        fireEvent.press(settingsButton);
      });

      // Should show Alert first
      expect(mockAlert).toHaveBeenCalled();

      // Should check canOpenURL but not call openURL
      await waitFor(() => {
        expect(mockCanOpenURL).toHaveBeenCalledWith('App-Prefs:Root');
        expect(mockOpenURL).not.toHaveBeenCalled();
        expect(mockOpenSettings).toHaveBeenCalled();
      });
    });

    it('falls back to openSettings if openURL throws error on iOS', async () => {
      const mockAuthenticate = jest.fn();
      mockUseAuthStore.mockReturnValue({
        ...defaultAuthState,
        authenticate: mockAuthenticate,
        hasLocalAuthentication: false,
      });

      // Mock openURL to throw an error
      mockOpenURL.mockRejectedValue(new Error('Cannot open URL'));

      // Mock Alert to immediately call the onPress callback of the second button
      mockAlert.mockImplementation((title, message, buttons) => {
        if (buttons && buttons[1] && buttons[1].onPress) {
          buttons[1].onPress();
        }
      });

      const { getByText } = render(<Login />);
      const settingsButton = getByText('common.goToSettings');

      await act(async () => {
        fireEvent.press(settingsButton);
      });

      // Should show Alert first
      expect(mockAlert).toHaveBeenCalled();

      // Should try openURL but fall back to openSettings
      await waitFor(() => {
        expect(mockCanOpenURL).toHaveBeenCalledWith('App-Prefs:Root');
        expect(mockOpenURL).toHaveBeenCalledWith('App-Prefs:Root');
        expect(mockOpenSettings).toHaveBeenCalled();
      });
    });
  });
});
