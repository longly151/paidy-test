/**
 * @format
 */

import Navigation from '../../src/core/utils/Navigation';
import { StackActions, DrawerActions } from '@react-navigation/native';

// Mock react-navigation
jest.mock('@react-navigation/native', () => ({
  StackActions: {
    push: jest.fn(),
    pop: jest.fn(),
    popToTop: jest.fn(),
    replace: jest.fn(),
  },
  DrawerActions: {
    toggleDrawer: jest.fn(),
  },
  createNavigationContainerRef: jest.fn(),
}));

describe('Navigation Utility', () => {
  let mockNavigationRef: any;

  beforeEach(() => {
    mockNavigationRef = {
      current: {
        navigate: jest.fn(),
        getCurrentRoute: jest.fn(),
        canGoBack: jest.fn(),
        getRootState: jest.fn(),
        goBack: jest.fn(),
        dispatch: jest.fn(),
      },
    };
    // Replace the navigationRef with our mock
    Navigation.navigationRef = mockNavigationRef;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('navigate', () => {
    it('handles screen and params object', () => {
      const data = { screen: 'Details' as any, params: { id: 1 } };
      Navigation.navigate('Main' as any, data);
      expect(mockNavigationRef.current.navigate).toHaveBeenCalledWith(
        'Main',
        data,
      );
    });
  });

  describe('getCurrentRoute', () => {
    it('calls navigationRef.getCurrentRoute', () => {
      const mockRoute = { name: 'Home', key: 'Home-123' };
      mockNavigationRef.current.getCurrentRoute.mockReturnValue(mockRoute);

      const result = Navigation.getCurrentRoute();

      expect(mockNavigationRef.current.getCurrentRoute).toHaveBeenCalled();
      expect(result).toBe(mockRoute);
    });
  });

  describe('canGoBack', () => {
    it('calls navigationRef.canGoBack', () => {
      mockNavigationRef.current.canGoBack.mockReturnValue(true);

      const result = Navigation.canGoBack();

      expect(mockNavigationRef.current.canGoBack).toHaveBeenCalled();
      expect(result).toBe(true);
    });
  });

  describe('getRootState', () => {
    it('calls navigationRef.getRootState', () => {
      const mockState = { index: 0, routes: [] };
      mockNavigationRef.current.getRootState.mockReturnValue(mockState);

      const result = Navigation.getRootState();

      expect(mockNavigationRef.current.getRootState).toHaveBeenCalled();
      expect(result).toBe(mockState);
    });
  });

  describe('goBack', () => {
    it('calls navigationRef.goBack', () => {
      Navigation.goBack();
      expect(mockNavigationRef.current.goBack).toHaveBeenCalled();
    });
  });

  describe('push', () => {
    it('dispatches StackActions.push with data', () => {
      const mockPushAction = 'PUSH_ACTION';
      const data = { id: 123 };
      (StackActions.push as jest.Mock).mockReturnValue(mockPushAction);

      Navigation.push('Details' as any, data);

      expect(StackActions.push).toHaveBeenCalledWith('Details', data);
      expect(mockNavigationRef.current.dispatch).toHaveBeenCalledWith(
        mockPushAction,
      );
    });
  });

  describe('pop', () => {
    it('dispatches StackActions.pop with custom count', () => {
      const mockPopAction = 'POP_ACTION';
      (StackActions.pop as jest.Mock).mockReturnValue(mockPopAction);

      Navigation.pop();
      expect(StackActions.pop).toHaveBeenCalledWith(1);

      Navigation.pop(3);

      expect(StackActions.pop).toHaveBeenCalledWith(3);
      expect(mockNavigationRef.current.dispatch).toHaveBeenCalledWith(
        mockPopAction,
      );
    });
  });

  describe('popToTop', () => {
    it('dispatches StackActions.popToTop', () => {
      const mockPopToTopAction = 'POP_TO_TOP_ACTION';
      (StackActions.popToTop as jest.Mock).mockReturnValue(mockPopToTopAction);

      Navigation.popToTop();

      expect(StackActions.popToTop).toHaveBeenCalled();
      expect(mockNavigationRef.current.dispatch).toHaveBeenCalledWith(
        mockPopToTopAction,
      );
    });
  });

  describe('openDrawer', () => {
    it('dispatches DrawerActions.toggleDrawer', () => {
      const mockToggleDrawerAction = 'TOGGLE_DRAWER_ACTION';
      (DrawerActions.toggleDrawer as jest.Mock).mockReturnValue(
        mockToggleDrawerAction,
      );

      Navigation.openDrawer();

      expect(DrawerActions.toggleDrawer).toHaveBeenCalled();
      expect(mockNavigationRef.current.dispatch).toHaveBeenCalledWith(
        mockToggleDrawerAction,
      );
    });
  });

  describe('replace', () => {
    it('dispatches StackActions.replace with data', () => {
      const mockReplaceAction = 'REPLACE_ACTION';
      const data = { replace: true };
      (StackActions.replace as jest.Mock).mockReturnValue(mockReplaceAction);

      Navigation.replace('NewScreen' as any, data);

      expect(StackActions.replace).toHaveBeenCalledWith('NewScreen', data);
      expect(mockNavigationRef.current.dispatch).toHaveBeenCalledWith(
        mockReplaceAction,
      );
    });
  });

  describe('Singleton Pattern', () => {
    it('returns the same instance', () => {
      const instance1 = Navigation;
      const instance2 = Navigation;
      expect(instance1).toBe(instance2);
    });
  });

  describe('Edge Cases', () => {
    it('handles null navigationRef gracefully', () => {
      Navigation.navigationRef = { current: null };

      expect(() => Navigation.navigate('Home' as any)).not.toThrow();
      expect(() => Navigation.goBack()).not.toThrow();
      expect(() => Navigation.getCurrentRoute()).not.toThrow();
    });
  });
});
