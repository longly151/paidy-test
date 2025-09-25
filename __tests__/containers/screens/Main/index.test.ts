/**
 * @format
 */

import MainScreens from '@/containers/screens/Main';

// Mock the Home component
jest.mock('@/containers/screens/Main/Home', () => ({
  __esModule: true,
  default: 'MockHome',
}));

describe('Main Screens Index', () => {
  it('should export Home screen', () => {
    expect(MainScreens).toHaveProperty('Home');
    expect(MainScreens.Home).toBe('MockHome');
  });

  it('should have correct screen structure', () => {
    expect(typeof MainScreens).toBe('object');
    expect(MainScreens).not.toBeNull();
  });

  it('should export all expected screens', () => {
    const screenKeys = Object.keys(MainScreens);
    expect(screenKeys).toContain('Home');
    expect(screenKeys.length).toBeGreaterThan(0);
  });

  it('should have valid screen components', () => {
    Object.keys(MainScreens).forEach(key => {
      const screen = MainScreens[key as keyof typeof MainScreens];
      expect(screen).toBeDefined();
      expect(screen).not.toBeNull();
    });
  });
});
