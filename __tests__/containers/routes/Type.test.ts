/**
 * @format
 */

import { SwitchScreens } from '../../../src/containers/routes';
import AuthScreens from '../../../src/containers/screens/Auth';
import MainScreens from '../../../src/containers/screens/Main';

// Import the type to ensure it compiles correctly
import type { ScreenName } from '../../../src/containers/routes/Type';

describe('Route Types', () => {
  describe('ScreenName type', () => {
    it('should include SwitchScreens keys', () => {
      // Test that SwitchScreens keys are valid ScreenName types
      const switchScreenKeys = Object.keys(SwitchScreens);
      expect(switchScreenKeys).toContain('AuthStack');
      expect(switchScreenKeys).toContain('MainStack');

      // Type check - these should compile without errors
      const authStackName: ScreenName = 'AuthStack';
      const mainStackName: ScreenName = 'MainStack';

      expect(authStackName).toBe('AuthStack');
      expect(mainStackName).toBe('MainStack');
    });

    it('should include AuthScreens keys', () => {
      // Test that AuthScreens keys are valid ScreenName types
      const authScreenKeys = Object.keys(AuthScreens);
      expect(authScreenKeys).toContain('Login');

      // Type check - this should compile without errors
      const loginScreenName: ScreenName = 'Login';

      expect(loginScreenName).toBe('Login');
    });

    it('should include MainScreens keys', () => {
      // Test that MainScreens keys are valid ScreenName types
      const mainScreenKeys = Object.keys(MainScreens);
      expect(mainScreenKeys).toContain('Home');

      // Type check - this should compile without errors
      const homeScreenName: ScreenName = 'Home';

      expect(homeScreenName).toBe('Home');
    });
  });
});
