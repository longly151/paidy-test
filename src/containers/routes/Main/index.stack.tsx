import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainScreens from '@/containers/screens/Main';

const Stack = createNativeStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {(Object.keys(MainScreens) as any).map(
        (key: keyof typeof MainScreens) => (
          <Stack.Screen key={key} name={key} component={MainScreens[key]} />
        ),
      )}
    </Stack.Navigator>
  );
}
