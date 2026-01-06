/**
 * Shared branding constants for Even mobile app and website
 * This is the SINGLE SOURCE OF TRUTH for brand colors, gradients, and styling values
 */

// Primary brand color - Teal
export const BRAND_COLOR_TEAL = '#14B8A6' as const;
export const BRAND_COLOR_TEAL_LIGHT = '#5EEAD4' as const;
export const BRAND_COLOR_TEAL_DARK = '#0D9488' as const;

// Teal color palette (matching app theme.ts and website tailwind.config.js)
export const colors = {
  teal: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: BRAND_COLOR_TEAL,
    600: BRAND_COLOR_TEAL_DARK,
    700: '#0F766E',
  },
  // Grays (matching app theme.ts)
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  // Status colors (matching app theme.ts)
  red: {
    50: '#FEF2F2',
    200: '#FECACA',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
  },
  green: {
    50: '#F0FDF4',
    600: '#16A34A',
    700: '#15803D',
  },
  blue: {
    50: '#EFF6FF',
    600: '#2563EB',
    700: '#1D4ED8',
  },
  purple: {
    50: '#FAF5FF',
    600: '#9333EA',
    700: '#7E22CE',
  },
  orange: {
    50: '#FFF7ED',
    200: '#FED7AA',
    600: '#EA580C',
    700: '#C2410C',
  },
  white: '#FFFFFF',
  black: '#000000',
} as const;

// Gradient definitions (from website tailwind.config.js)
export const gradients = {
  'ombre-light': 'linear-gradient(135deg, #5EEAD4 0%, #14B8A6 100%)',
  'ombre-dark': 'linear-gradient(135deg, #0D9488 0%, #14B8A6 100%)',
  'teal-aura': 'radial-gradient(circle at 50% 0%, rgba(20, 184, 166, 0.08) 0%, transparent 70%)',
} as const;

// Dark mode background colors (from website tailwind.config.js)
export const darkBgColors = {
  base: '#050607',
  surface: '#0B0F10',
  elevated: '#0E1315',
} as const;

// Brand name
export const BRAND_NAME = 'Even' as const;

// AI feature naming (from app documentation)
export const AI_FEATURE_NAME = 'Ask Even' as const;
