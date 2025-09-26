import React from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/core/configs/i18n';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Theme from './core/themes';
import AppNavigator from './app/routes';

export default function AppContainer() {
  return (
    <I18nextProvider i18n={i18n}>
      <SafeAreaProvider>
        <Theme>
          <AppNavigator />
        </Theme>
      </SafeAreaProvider>
    </I18nextProvider>
  );
}
