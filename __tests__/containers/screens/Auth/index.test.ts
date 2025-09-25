/**
 * @format
 */

import AuthScreens from '@/containers/screens/Auth';

// Mock the Login component
jest.mock('@/containers/screens/Auth/Login', () => ({
  __esModule: true,
  default: 'MockLogin',
}));

describe('Auth Screens Index', () => {
  it('should export Login screen', () => {
    expect(AuthScreens).toHaveProperty('Login');
    expect(AuthScreens.Login).toBe('MockLogin');
  });

  it('should have correct screen structure', () => {
    expect(typeof AuthScreens).toBe('object');
    expect(AuthScreens).not.toBeNull();
  });

  it('should export all expected screens', () => {
    const screenKeys = Object.keys(AuthScreens);
    expect(screenKeys).toContain('Login');
    expect(screenKeys.length).toBeGreaterThan(0);
  });

  it('should have valid screen components', () => {
    Object.keys(AuthScreens).forEach(key => {
      const screen = AuthScreens[key as keyof typeof AuthScreens];
      expect(screen).toBeDefined();
      expect(screen).not.toBeNull();
    });
  });
});
