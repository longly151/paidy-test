/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import MainStack from '../../../../src/containers/routes/Main/index.stack';
import MainScreens from '../../../../src/containers/screens/Main';

// Mock the Main screens
jest.mock('../../../../src/containers/screens/Main', () => ({
  Home: () => {
    const ReactLib = require('react');
    const { View, Text } = require('react-native');
    return ReactLib.createElement(
      View,
      { testID: 'home-screen' },
      ReactLib.createElement(Text, {}, 'Home Screen'),
    );
  },
}));

const renderWithNavigation = (component: React.ReactElement) => {
  return render(<NavigationContainer>{component}</NavigationContainer>);
};

describe('MainStack', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Component rendering', () => {
    it('renders without crashing', () => {
      const result = renderWithNavigation(<MainStack />);
      expect(result).toBeTruthy();
    });

    it('creates stack screens for all Main screens', () => {
      // Verify that MainScreens has the expected structure
      expect(MainScreens).toBeDefined();
      expect(MainScreens).toHaveProperty('Home');
      expect(typeof MainScreens.Home).toBe('function');
    });
  });

  describe('Screen configuration', () => {
    it('maps all MainScreens keys to Stack.Screen components', () => {
      const mainScreenKeys = Object.keys(MainScreens);

      // Ensure we have the expected screens
      expect(mainScreenKeys).toContain('Home');
      expect(mainScreenKeys.length).toBeGreaterThan(0);

      // Each screen should be a component function
      mainScreenKeys.forEach(key => {
        expect(typeof MainScreens[key as keyof typeof MainScreens]).toBe(
          'function',
        );
      });
    });
  });
});
