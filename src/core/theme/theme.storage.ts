import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode } from './theme.types';

const THEME_MODE_KEY = '@filmOs:theme_mode';
const DARK_MODE_KEY = '@filmOs:dark_mode';

const ERROR_SAVE_THEME = 'Failed to save theme preference';
const ERROR_GET_THEME = 'Failed to get theme preference';
const ERROR_SAVE_DARK_MODE = 'Failed to save dark mode enabled state';
const ERROR_GET_DARK_MODE = 'Failed to get dark mode enabled state';

export const saveThemePreference = async (mode: ThemeMode): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_MODE_KEY, mode);
  } catch (error) {
    if (__DEV__) {
      console.warn(ERROR_SAVE_THEME, error);
    }
    throw error;
  }
};

export const getThemePreference = async (): Promise<ThemeMode> => {
  try {
    const value = await AsyncStorage.getItem(THEME_MODE_KEY);
    
    if (value === null) {
      return ThemeMode.AUTO;
    }
    
    if (Object.values(ThemeMode).includes(value as ThemeMode)) {
      return value as ThemeMode;
    }
    
    return ThemeMode.AUTO;
  } catch (error) {
    if (__DEV__) {
      console.warn(ERROR_GET_THEME, error);
    }
    return ThemeMode.AUTO;
  }
};

export const saveDarkModeEnabled = async (enabled: boolean): Promise<void> => {
  try {
    await AsyncStorage.setItem(DARK_MODE_KEY, JSON.stringify(enabled));
  } catch (error) {
    if (__DEV__) {
      console.warn(ERROR_SAVE_DARK_MODE, error);
    }
    throw error;
  }
};

export const getDarkModeEnabled = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(DARK_MODE_KEY);
    
    if (value === null) {
      return false;
    }
    
    return JSON.parse(value);
  } catch (error) {
    if (__DEV__) {
      console.warn(ERROR_GET_DARK_MODE, error);
    }
    return false;
  }
};
