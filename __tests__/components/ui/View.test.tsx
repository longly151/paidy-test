/**
 * @format
 */

import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';
import View from '../../../src/components/ui/View';

describe('View Component', () => {
  it('renders correctly with children', () => {
    const { getByText } = render(
      <View>
        <Text>Child View</Text>
      </View>,
    );
    expect(getByText('Child View')).toBeDefined();
  });

  it('passes through style props', () => {
    const testStyle = { backgroundColor: 'red', padding: 10 };
    const { getByTestId } = render(
      <View style={testStyle} testID="test-view" />,
    );
    const viewElement = getByTestId('test-view');
    expect(viewElement.props.style).toEqual([testStyle]);
  });
});
