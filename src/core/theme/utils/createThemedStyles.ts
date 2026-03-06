import { useMemo } from "react";
import { Theme } from "../theme.types";
import { useTheme } from "../ThemeContext";

export function createThemedStyles<T>(factory: (theme: Theme) => T): () => T {
  return function useThemedStyles(): T {
    const { theme } = useTheme();
    
    const styles = useMemo(() => factory(theme), [theme]);
    
    return styles;
  };
}
