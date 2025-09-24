import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { vars, useColorScheme } from 'nativewind';
import DefaultTheme from './config/default/index';

export const themes = {
  Default: DefaultTheme,
};

const tailwindThemes = {
  Default: {
    light: vars(
      Object.keys(DefaultTheme.Light.colors).reduce((result: any, currentKey) => {
        result[`--color-${currentKey}`] =
          DefaultTheme.Light.colors[currentKey as keyof typeof DefaultTheme.Light.colors];
        return result;
      }, {}),
    ),
    dark: vars(
      Object.keys(DefaultTheme.Dark.colors).reduce((result: any, currentKey) => {
        result[`--color-${currentKey}`] =
          DefaultTheme.Dark.colors[currentKey as keyof typeof DefaultTheme.Dark.colors];
        return result;
      }, {}),
    ),
  },
};

export interface ThemeProps {
  name?: keyof typeof tailwindThemes;
  style?: StyleProp<ViewStyle>;
  children?: any;
}

const Theme: React.FC<ThemeProps> = props => {
  const { name = 'Default', style, children, ...otherProps } = props;
  const { colorScheme } = useColorScheme();

  return (
    <View
      // @ts-ignore
      // eslint-disable-next-line react-native/no-inline-styles
      style={[tailwindThemes[name][colorScheme], { flex: 1 }, style]}
      {...otherProps}
    >
      {children}
    </View>
  );
};

export default Theme;
