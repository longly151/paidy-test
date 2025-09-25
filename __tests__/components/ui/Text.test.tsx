/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import Text from '../../../src/components/ui/Text';

describe('Text Component', () => {
  it('renders correctly with default props', () => {
    const { getByText } = render(<Text>Hello World</Text>);
    expect(getByText('Hello World')).toBeDefined();
  });

  it('passes through other props', () => {
    const { getByText } = render(
      <Text className="custom-class" numberOfLines={1} testID="test-text">
        Props Test
      </Text>,
    );
    const textElement = getByText('Props Test');
    expect(textElement.props.className).toContain('custom-class');
    expect(textElement.props.numberOfLines).toBe(1);
    expect(textElement.props.testID).toBe('test-text');
  });
});
