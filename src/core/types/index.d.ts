declare module '@react-navigation/native' {
  export const createStaticNavigation: typeof import('@react-navigation/native/lib/typescript/src/createStaticNavigation').default;
  export const Link: typeof import('@react-navigation/native/lib/typescript/src/Link').default;
  export const LinkingContext: typeof import('@react-navigation/native/lib/typescript/src/LinkingContext').default;
  export const LocaleDirContext: typeof import('@react-navigation/native/lib/typescript/src/LocaleDirContext').default;
  export const NavigationContainer: typeof import('@react-navigation/native/lib/typescript/src/NavigationContainer').default;
  export const ServerContainer: typeof import('@react-navigation/native/lib/typescript/src/ServerContainer').default;
  export const DarkTheme: typeof import('@react-navigation/native/lib/typescript/src/theming/DarkTheme').default;
  export const DefaultTheme: typeof import('@react-navigation/native/lib/typescript/src/theming/DefaultTheme').default;
  export function useTheme(): App.Theme;
  export * from '@react-navigation/native/lib/typescript/src/types';
  export const useLinkBuilder: typeof import('@react-navigation/native/lib/typescript/src/useLinkBuilder').default;
  export const useLinkProps: typeof import('@react-navigation/native/lib/typescript/src/useLinkProps').default;
  export const useLinkTo: typeof import('@react-navigation/native/lib/typescript/src/useLinkTo').default;
  export const useScrollToTop: typeof import('@react-navigation/native/lib/typescript/src/useScrollToTop').default;
  export * from '@react-navigation/core';
}
