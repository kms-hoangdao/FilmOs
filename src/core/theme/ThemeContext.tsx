import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState
} from "react";
import { useColorScheme } from "react-native";
import { getThemePreference, saveThemePreference } from "./theme.storage";
import { Theme, ThemeMode } from "./theme.types";
import { getTheme } from "./themes";

const ERROR_THEME_LOAD = "Failed to load theme preference";
const ERROR_THEME_SAVE = "Failed to save theme preference";
const ERROR_USE_THEME_OUTSIDE_PROVIDER =
  "useTheme must be used within a ThemeProvider";

export interface ThemeContextValue {
  theme: Theme;
  themeMode: ThemeMode;
  isDark: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const themeModeState = useState<ThemeMode>(ThemeMode.AUTO);
  const themeMode = themeModeState[0];
  const setThemeModeState = themeModeState[1];
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        const savedMode = await getThemePreference();
        setThemeModeState(savedMode);
      } catch (error) {
        if (__DEV__) {
          console.warn(ERROR_THEME_LOAD, error);
        }
        setThemeModeState(ThemeMode.AUTO);
      } finally {
        setIsLoading(false);
      }
    };

    loadThemePreference();
  }, []);

  const theme = getTheme(themeMode, systemColorScheme);
  const isDark = theme.isDark;

  const setThemeMode = (mode: ThemeMode): void => {
    setThemeModeState(mode);
    saveThemePreference(mode).catch((error) => {
      if (__DEV__) {
        console.warn(ERROR_THEME_SAVE, error);
      }
    });
  };

  const toggleTheme = () => {
    if (themeMode === ThemeMode.AUTO) {
      const newMode = isDark ? ThemeMode.LIGHT : ThemeMode.DARK;
      setThemeMode(newMode);
    } else if (themeMode === ThemeMode.LIGHT) {
      setThemeMode(ThemeMode.DARK);
    } else {
      setThemeMode(ThemeMode.LIGHT);
    }
  };

  const contextValue = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeMode,
      isDark,
      setThemeMode,
      toggleTheme
    }),
    [theme, themeMode, isDark]
  );

  if (isLoading) {
    return null;
  }

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error(ERROR_USE_THEME_OUTSIDE_PROVIDER);
  }

  return context;
};
