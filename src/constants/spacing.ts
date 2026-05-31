/**
 * Global Spacing & Typography Constants
 * Dit zorgt voor consistent spacing en sizing throughout de app
 * Volg de 8px-based grid: 8, 16, 24, 32, 40, 48, etc.
 */

export const SPACING = {
  // Padding/Margin values
  xs: 4,        // Micro spacing (rarely used)
  sm: 8,        // Small (internal padding)
  md: 12,       // Medium (default padding)
  lg: 16,       // Large (section margins)
  xl: 24,       // Extra large (screen padding, major sections)
  xxl: 32,      // Double extra large (screen-wide margins)
  xxxl: 48,     // Triple (large gaps)
};

export const BORDER_RADIUS = {
  sm: 4,        // Subtle rounding
  md: 8,        // Standard (buttons, inputs)
  lg: 12,       // Larger components
  xl: 16,       // Large cards
  full: 999,    // Circular
};

export const FONT_SIZE = {
  xs: 10,       // Very small (hint text, badges)
  sm: 12,       // Small (error messages, captions)
  body: 14,     // Body text (default)
  base: 16,     // Medium (descriptions)
  lg: 18,       // Large (screen titles)
  xl: 24,       // Extra large (page headers)
  xxl: 28,      // Massive (main titles)
  xxxl: 32,     // Full page title
};

export const FONT_WEIGHT = {
  regular: '400',
  semibold: '600',
  bold: '700',
};

export const LINE_HEIGHT = {
  tight: 1.2,   // Headings
  normal: 1.5,  // Body text
  relaxed: 1.8, // Large text
};

export const SHADOW = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  heavy: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};

// Component sizing (accessibility guidelines: min 44px touch target)
export const COMPONENT_SIZES = {
  BUTTON_HEIGHT: 44,        // Minimum touch target height
  INPUT_HEIGHT: 44,         // Input field height
  ICON_SMALL: 20,           // Small icons
  ICON_MEDIUM: 24,          // Medium icons (tab icons)
  ICON_LARGE: 32,           // Large icons (headers)
};


