import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import React from 'react';

export interface TextProps extends RNTextProps {}

const Text: React.FC<TextProps> = React.forwardRef((props, ref: any) => {
  const { className: classNameProp, ...otherProps } = props;

  const defaultClassName = 'text-text'; // Use theme.colors.text as default color
  const className = ` ${defaultClassName} ${classNameProp || ''}`;

  return (
    <RNText ref={ref} {...otherProps} className={className}>
      {props.children}
    </RNText>
  );
});

export interface TextType extends RNText {}

export default Text;
