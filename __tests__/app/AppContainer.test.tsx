/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import AppContainer from '../../src/app/app.container';

// Mock the theme module
jest.mock('../../src/core/themes', () => {
  return ({ children }: any) => children;
});

// Mock the navigator
jest.mock('../../src/app/app.navigator', () => {
  return () => null;
});

// Mock i18n config
jest.mock('../../src/core/configs/i18n', () => ({
  language: 'en',
  changeLanguage: jest.fn(),
  t: (key: string) => key,
}));

describe('AppContainer', () => {
  it('renders without crashing', () => {
    const { toJSON } = render(<AppContainer />);
    expect(toJSON()).toBeDefined();
  });
});
