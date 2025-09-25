/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import Theme from '../../../src/core/themes';

describe('Theme Component', () => {
  it('renders without crashing', () => {
    const { toJSON } = render(<Theme />);
    expect(toJSON()).toBeDefined();
  });

  it('renders children correctly', () => {
    const { getByText } = render(
      <Theme>
        <Text>Test Content</Text>
      </Theme>,
    );
    expect(getByText('Test Content')).toBeDefined();
  });
});
