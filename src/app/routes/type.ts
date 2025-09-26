import { SwitchScreens } from '@/app/routes';
import AuthScreens from '@/app/screens/Auth';
import MainScreens from '@/app/screens/Main';

export type ScreenName =
  | keyof typeof SwitchScreens
  | keyof typeof AuthScreens
  | keyof typeof MainScreens;
