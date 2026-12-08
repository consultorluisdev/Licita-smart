import { DefaultTheme, DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Theme as PaperTheme } from 'react-native-paper';
import { Font } from '@expo/google-fonts';

// Extensão do tema do React Navigation
export type ThemeName = 'light' | 'dark';

// Design System Theme
export const DESIGN_SYSTEM = {
  // Cores
  colors: {
    primary: '#1A73E8',
    secondary: '#34A853',
    dark: '#0D1B2A',
    light: '#F8F9FA',
    accent: '#FF5722',
    success: '#34A853',
    error: '#FF1744',
    warning: '#FF8F00',
    info: '#1E88E5',

    // Textos
    textPrimary: '#202124',
    textSecondary: '#5F6368',
    textDisabled: '#B0BEC5',
    textInverse: '#FFFFFF',

    // Fundos
    background: '#F8F9FA',
    backgroundDark: '#0D1B2A',
    cardBackground: '#FFFFFF',
    cardBackgroundDark: '#1A2B4A',

    // Borders
    border: '#DEE2E6',
    borderFocus: '#1A73E8',
    borderError: '#FF1744',

    // Estado
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
  },

  // Tipografia
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
    },
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      '2xl': 32,
      '3xl': 40,
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  // Espaçamento
  spacing: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    8: 32,
    10: 40,
    12: 48,
    16: 64,
    20: 80,
    24: 96,
  },

  // Border radius
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },

  // Sombras
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.23,
      shadowRadius: 2.62,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 4.65,
      elevation: 8,
    },
  },

  // Componentes
  components: {
    button: {
      default: {
        height: 40,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 120,
      },
      text: {
        height: 40,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
      },
      disabled: {
        opacity: 0.5,
      },
      textColor: 'white',
      textColorDisabled: 'textDisabled',
    },

    input: {
      default: {
        height: 48,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        fontSize: 16,
        color: 'textPrimary',
        borderWidth: 1,
        borderColor: 'border',
      },
      disabled: {
        opacity: 0.7,
        backgroundColor: 'background',
      },
    },

    card: {
      default: {
        backgroundColor: 'cardBackground',
        borderRadius: 8,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
      },
    },
  },

  // Quebras de ponto
  breakpoints: {
    xs: 0,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },

  // Z-index
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    modal: 1040,
    popover: 1060,
  },
};

// Tema Light
export const LIGHT_THEME = {
  ...DESIGN_SYSTEM,
  colors: {
    ...DESIGN_SYSTEM.colors,
    background: DESIGN_SYSTEM.colors.light,
    cardBackground: DESIGN_SYSTEM.colors.white,
    textPrimary: DESIGN_SYSTEM.colors.textPrimary,
    textSecondary: DESIGN_SYSTEM.colors.textSecondary,
    border: DESIGN_SYSTEM.colors.border,
  },
  dark: false,
};

// Tema Dark
export const DARK_THEME = {
  ...DESIGN_SYSTEM,
  colors: {
    ...DESIGN_SYSTEM.colors,
    background: DESIGN_SYSTEM.colors.backgroundDark,
    cardBackground: '#16213E',
    textPrimary: DESIGN_SYSTEM.colors.textInverse,
    textSecondary: '#A0AEC0',
    border: '#4A5568',
  },
  dark: true,
};

// Tema atual
let currentTheme: ThemeName = 'light';

export const setTheme = (theme: ThemeName) => {
  currentTheme = theme;
};

export const getCurrentTheme = () => {
  return currentTheme === 'dark' ? DARK_THEME : LIGHT_THEME;
};

// Exporta para uso global
export type { ThemeName };
export default {
  LIGHT_THEME,
  DARK_THEME,
  setTheme,
  getCurrentTheme,
};