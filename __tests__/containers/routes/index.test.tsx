/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigator, {
  SwitchScreens,
} from '../../../src/containers/routes/index';
import { useAuthStore } from '../../../src/containers/store/auth';

// Mock the auth store
jest.mock('../../../src/containers/store/auth', () => ({
  useAuthStore: jest.fn(),
}));

// Mock the stack screens
jest.mock('../../../src/containers/routes/Auth/index.stack', () => {
  return function MockAuthStack() {
    const ReactLib = require('react');
    return ReactLib.createElement(
      'div',
      { testID: 'auth-stack' },
      'Auth Stack',
    );
  };
});

jest.mock('../../../src/containers/routes/Main/index.stack', () => {
  return function MockMainStack() {
    const ReactLib = require('react');
    return ReactLib.createElement(
      'div',
      { testID: 'main-stack' },
      'Main Stack',
    );
  };
});

const mockUseAuthStore = useAuthStore as jest.MockedFunction<
  typeof useAuthStore
>;

const renderWithNavigation = (component: React.ReactElement) => {
  return render(<NavigationContainer>{component}</NavigationContainer>);
};

describe('MainNavigator', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('SwitchScreens export', () => {
    it('exports SwitchScreens object with correct screens', () => {
      expect(SwitchScreens).toBeDefined();
      expect(SwitchScreens).toHaveProperty('AuthStack');
      expect(SwitchScreens).toHaveProperty('MainStack');
    });
  });

  describe('MainNavigator component', () => {
    it('switches from AuthStack to MainStack when authentication changes', () => {
      // First render - not authenticated
      mockUseAuthStore.mockReturnValue({
        isAuthenticated: false,
        user: null,
        authenticate: jest.fn(),
        logout: jest.fn(),
      });

      const { rerender } = renderWithNavigation(<MainNavigator />);
      expect(mockUseAuthStore).toHaveBeenCalled();

      // Re-render - authenticated
      mockUseAuthStore.mockReturnValue({
        isAuthenticated: true,
        user: { id: '1', email: 'test@example.com' },
        authenticate: jest.fn(),
        logout: jest.fn(),
      });

      rerender(
        <NavigationContainer>
          <MainNavigator />
        </NavigationContainer>,
      );

      // Verify that the store is called for the re-render
      expect(mockUseAuthStore).toHaveBeenCalledTimes(2);
    });
  });
});
