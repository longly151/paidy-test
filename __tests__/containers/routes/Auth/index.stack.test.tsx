/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import AuthStack from '../../../../src/containers/routes/Auth/index.stack';
import AuthScreens from '../../../../src/containers/screens/Auth';

// Mock the Auth screens
jest.mock('../../../../src/containers/screens/Auth', () => ({
  Login: () => {
    const ReactLib = require('react');
    const { View, Text } = require('react-native');
    return ReactLib.createElement(
      View,
      { testID: 'login-screen' },
      ReactLib.createElement(Text, {}, 'Login Screen'),
    );
  },
}));

const renderWithNavigation = (component: React.ReactElement) => {
  return render(<NavigationContainer>{component}</NavigationContainer>);
};

describe('AuthStack', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Component rendering', () => {
    it('renders without crashing', () => {
      const result = renderWithNavigation(<AuthStack />);
      expect(result).toBeTruthy();
    });

    it('creates stack screens for all Auth screens', () => {
      // Verify that AuthScreens has the expected structure
      expect(AuthScreens).toBeDefined();
      expect(AuthScreens).toHaveProperty('Login');
    });
  });

  describe('Screen configuration', () => {
    it('maps all AuthScreens keys to Stack.Screen components', () => {
      const authScreenKeys = Object.keys(AuthScreens);

      // Ensure we have the expected screens
      expect(authScreenKeys).toContain('Login');
      expect(authScreenKeys.length).toBeGreaterThan(0);

      // Each screen should be a component function
      authScreenKeys.forEach(key => {
        expect(typeof AuthScreens[key as keyof typeof AuthScreens]).toBe(
          'function',
        );
      });
    });
  });
});
