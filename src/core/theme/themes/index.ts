import { Theme, ThemeMode } from '../theme.types';
import { lightTheme } from './light.theme';
import { darkTheme } from './dark.theme';

export function getTheme(
  mode: ThemeMode,
  systemColorScheme: 'light' | 'dark' | null | undefined
): Theme {
  if (mode === ThemeMode.LIGHT) {
    return lightTheme;
  }
  
  if (mode === ThemeMode.DARK) {
    return darkTheme;
  }
  
  if (mode === ThemeMode.AUTO) {
    return systemColorScheme === 'dark' ? darkTheme : lightTheme;
  }
  
  return lightTheme;
}

export { lightTheme } from './light.theme';
export { darkTheme } from './dark.theme';
