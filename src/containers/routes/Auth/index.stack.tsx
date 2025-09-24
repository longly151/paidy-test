import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthScreens from '@/containers/screens/Auth';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {(Object.keys(AuthScreens) as any).map(
        (key: keyof typeof AuthScreens) => (
          <Stack.Screen key={key} name={key} component={AuthScreens[key]} />
        ),
      )}
    </Stack.Navigator>
  );
}
