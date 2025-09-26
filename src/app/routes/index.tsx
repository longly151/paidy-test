import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './Auth/index.stack';
import MainStack from './Main/index.stack';
import { useAuthStore } from '@/app/store/auth';
import DefaultTheme from '@/core/themes/config/default';
import { NavigationContainer } from '@react-navigation/native';
import Navigation from '@/core/utils/Navigation';

const Stack = createNativeStackNavigator();

export const SwitchScreens = {
  AuthStack,
  MainStack,
};

export default function AppNavigator() {
  const { isAuthenticated } = useAuthStore();

  // Only use light theme based on the requirement of the test
  // For the dark theme use:
  // const theme = useMemo(
  //   () => (colorScheme === 'dark' ? DefaultTheme.Light : DefaultTheme.Dark),
  //   [colorScheme],
  // ); // colorScheme is imported from 'nativewind'

  const theme = DefaultTheme.Light;

  return (
    <NavigationContainer ref={Navigation.navigationRef} theme={theme}>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <Stack.Screen
            name="AuthStack"
            component={AuthStack}
            options={{ headerShown: false }}
          />
        ) : (
          <Stack.Screen
            name="MainStack"
            component={MainStack}
            options={{ headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
