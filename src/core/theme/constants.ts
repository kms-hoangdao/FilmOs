/**
 * Design system constants
 * Shared spacing, typography, border, and shadow values
 */

export const SPACING = {
  XS: 4,
  SM: 8,
  MD: 12,
  LG: 16,
  XL: 24,
  XXL: 32
} as const;

export const FONT_SIZE = {
  SM: 12,
  MD: 14,
  LG: 16,
  XL: 20,
  XXL: 28
} as const;

export const FONT_WEIGHT = {
  REGULAR: "400",
  MEDIUM: "500",
  SEMIBOLD: "600",
  BOLD: "700"
} as const;

export const BORDER_RADIUS = {
  SM: 8,
  MD: 12,
  LG: 16,
  XL: 20
} as const;

export const SHADOW = {
  OFFSET_WIDTH: 0,
  OFFSET_HEIGHT: 2,
  OPACITY_LIGHT: 0.1,
  OPACITY_DARK: 0.3,
  RADIUS: 4,
  ELEVATION: 3
} as const;

export const BORDER_WIDTH = {
  DEFAULT: 1,
  THICK: 2
} as const;

export const COLOR_SWATCH = {
  WIDTH: 40,
  HEIGHT: 24
} as const;
