/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import AppNavigator from '../../src/app/app.navigator';

// Mock the MainNavigator
jest.mock('../../src/containers/routes', () => {
  return () => null;
});

// Mock Navigation utility
jest.mock('../../src/core/utils/Navigation', () => ({
  navigationRef: { current: null },
}));

// Mock theme config
jest.mock('../../src/core/themes/config/default', () => ({
  Light: {
    colors: {
      primary: '#007AFF',
      background: '#FFFFFF',
      card: '#FFFFFF',
      text: '#000000',
      border: '#C6C6C8',
      notification: '#FF3B30',
    },
  },
  Dark: {
    colors: {
      primary: '#0A84FF',
      background: '#000000',
      card: '#1C1C1E',
      text: '#FFFFFF',
      border: '#38383A',
      notification: '#FF453A',
    },
  },
}));

describe('AppNavigator', () => {
  it('renders without crashing', () => {
    const { toJSON } = render(<AppNavigator />);
    expect(toJSON()).toBeDefined();
  });
});
