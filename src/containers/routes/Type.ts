import { SwitchScreens } from '@/containers/routes';
import AuthScreens from '@/containers/screens/Auth';
import MainScreens from '@/containers/screens/Main';

export type ScreenName =
  | keyof typeof SwitchScreens
  | keyof typeof AuthScreens
  | keyof typeof MainScreens;
