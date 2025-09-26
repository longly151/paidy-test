/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import App from '../App';

// Mock AppContainer
jest.mock('../src/index', () => {
  return () => null;
});

describe('App Component', () => {
  it('renders correctly', () => {
    const { toJSON } = render(<App />);
    expect(toJSON()).toBeDefined();
    expect(() => render(<App />)).not.toThrow();
  });
});
