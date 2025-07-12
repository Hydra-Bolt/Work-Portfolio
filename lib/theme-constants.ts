/**
 * Theme Constants
 * Centralized constants for consistent theming across the application
 */

export const THEME_COLORS = {
  primary: '#ECE03A',
  neutral: {
    900: '#171717',
    800: '#262626',
    700: '#404040',
    600: '#525252',
    500: '#737373',
    400: '#a3a3a3',
    300: '#d4d4d4',
    200: '#e5e5e5',
    100: '#f5f5f5',
    50: '#fafafa',
  },
  text: {
    primary: '#dfd3c3',
    secondary: '#a3a3a3',
  }
} as const;

export const THEME_SPACING = {
  xs: '0.5rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
  '2xl': '4rem',
  '3xl': '6rem',
} as const;

export const THEME_ANIMATIONS = {
  durations: {
    fast: '200ms',
    normal: '300ms',
    slow: '500ms',
  },
  easings: {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  }
} as const;

export const THEME_BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export type ThemeColors = typeof THEME_COLORS;
export type ThemeSpacing = typeof THEME_SPACING;
export type ThemeAnimations = typeof THEME_ANIMATIONS;
export type ThemeBreakpoints = typeof THEME_BREAKPOINTS;
