import React from 'react';
import {
  StyleProp,
  View as RNView,
  ViewProps as RNViewProps,
  ViewStyle,
} from 'react-native';

export interface ViewProps extends RNViewProps {}

const View: React.FC<ViewProps> = React.forwardRef((props, ref: any) => {
  const { style: styleProp, ...otherProps } = props;
  const style: StyleProp<ViewStyle> = [styleProp];
  return (
    <RNView ref={ref} {...otherProps} style={style}>
      {props.children}
    </RNView>
  );
});

export interface ViewType extends RNView {}

export default View;
