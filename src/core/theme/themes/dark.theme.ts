import { Theme, ThemeMode } from '../theme.types';

export const darkTheme: Theme = {
  mode: ThemeMode.DARK,
  isDark: true,
  
  colors: {
    background: '#000000',
    surface: '#1C1C1E',
    card: '#1C1C1E',
    text: '#FFFFFF',
    textSecondary: '#8E8E93',
    textTertiary: '#AEAEB2',
    primary: '#0A84FF',
    secondary: '#8E8E93',
    accent: '#0A84FF',
    border: '#38383A',
    borderLight: '#2C2C2E',
    inputBackground: '#1C1C1E',
    placeholder: '#8E8E93',
    success: '#32D74B',
    warning: '#FF9F0A',
    error: '#FF453A',
    info: '#0A84FF',
    overlay: 'rgba(0, 0, 0, 0.8)',
    shadow: '#000000',
    badgeBackground: '#2C2C2E',
    badgeText: '#AEAEB2',
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
  },
  
  typography: {
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 20,
      xl: 24,
      xxl: 32,
      xxxl: 64,
    },
    fontWeight: {
      regular: '400',
      medium: '500',
      semiBold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: 18,
      normal: 22,
      relaxed: 28,
    },
  },
  
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
  
  shadow: {
    small: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 3,
    },
    large: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.5,
      shadowRadius: 8,
      elevation: 5,
    },
  },
};
