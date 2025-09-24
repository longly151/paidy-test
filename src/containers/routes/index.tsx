import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from './Auth/index.stack';
import MainStack from './Main/index.stack';
import { useAuthStore } from '@/containers/store/auth';

const Stack = createNativeStackNavigator();

export const SwitchScreens = {
  AuthStack,
  MainStack,
};

function SwitchStack() {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <Stack.Screen
        name="AuthStack"
        component={AuthStack}
        options={{ headerShown: false }}
      />
    );
  }

  return (
    <Stack.Screen
      name="MainStack"
      component={MainStack}
      options={{ headerShown: false }}
    />
  );
}

export default function MainNavigator() {
  return <Stack.Navigator>{SwitchStack()}</Stack.Navigator>;
}
