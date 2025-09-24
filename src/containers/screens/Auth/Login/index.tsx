import React, { useEffect } from 'react';
import { Text, View } from '@/components';
import { useAuthStore } from '@/containers/store/auth';
import {
  TouchableOpacity,
  Alert,
  Linking,
  AppState,
  Platform,
} from 'react-native';
import Navigation from '@/core/utils/Navigation';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface LoginProps {}

const Login: React.FC<LoginProps> = () => {
  const { t } = useTranslation();

  const {
    authenticate,
    isLoading,
    error,
    isAuthenticated,
    hasLocalAuthentication,
    checkLocalAuthentication,
  } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      Navigation.navigate('MainStack');
    }
  }, [isAuthenticated]);

  useEffect(() => {
    checkLocalAuthentication();
  }, [checkLocalAuthentication]);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active') {
        checkLocalAuthentication();
      }
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => subscription?.remove();
  }, [checkLocalAuthentication]);

  const openSecuritySettings = async () => {
    try {
      if (Platform.OS === 'ios') {
        // Show alert to guide iOS users
        Alert.alert(
          t('auth.setAuthenticationToProceed'),
          t('auth.authenticateInstructionIOS'),
          [
            { text: t('common.cancel'), style: 'cancel' },
            {
              text: t('common.goToSettings'),
              onPress: async () => {
                try {
                  // Try to open Face ID & Passcode settings directly
                  const supported = await Linking.canOpenURL('App-Prefs:Root');
                  if (supported) {
                    await Linking.openURL('App-Prefs:Root');
                  } else {
                    // Fallback to general settings
                    await Linking.openSettings();
                  }
                } catch {
                  await Linking.openSettings();
                }
              },
            },
          ],
        );
      } else {
        // Android - Try to open security settings directly
        try {
          await Linking.sendIntent('android.app.action.SET_NEW_PASSWORD');
        } catch {
          await Linking.openSettings();
        }
      }
    } catch (linkingError) {
      console.log('linkingError', linkingError);
      // If all fails, open general settings
      Linking.openSettings();
    }
  };

  const handleAuthenticate = async () => {
    if (hasLocalAuthentication) {
      await authenticate();
    } else {
      openSecuritySettings();
    }
  };

  return (
    <SafeAreaView className="flex-1">
      <View className="flex-1 px justify-end py-4">
        {error && <Text className="text-error text-center">{error}</Text>}
        <Text className="text-center my-5 text-2xl">
          {t('auth.setAuthenticationToProceed')}
        </Text>

        <View className="items-center">
          <TouchableOpacity
            onPress={handleAuthenticate}
            disabled={isLoading}
            className={`py-4 px-10 rounded-full self-center ${
              isLoading ? 'bg-grey3' : 'bg-primary'
            }`}
          >
            <Text className="text-white text-center font-semibold text-lg">
              {isLoading
                ? t('auth.authenticating')
                : hasLocalAuthentication
                ? t('auth.authenticate')
                : t('common.goToSettings')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Login;
