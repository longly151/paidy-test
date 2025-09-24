import React, { useMemo } from 'react';
import Navigation from '../core/utils/Navigation';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'nativewind';
import DefaultTheme from '@/core/themes/config/default';
import MainNavigator from '@/containers/routes';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { colorScheme } = useColorScheme();

  const theme: any = useMemo(
    () => (colorScheme === 'dark' ? DefaultTheme.Dark : DefaultTheme.Light),
    [colorScheme],
  );

  return (
    <NavigationContainer ref={Navigation.navigationRef} theme={theme}>
      <Stack.Navigator>
        <Stack.Screen
          name="MainNavigator"
          component={MainNavigator}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
