/**
 * Design tokens — Typography scale from Figma
 * Font: Roboto (Weight: 400, 500, 700)
 */

export const typography = {
  fontFamily: {
    primary: "'Roboto', sans-serif",
    mono: "'Roboto Mono', monospace",
  },

  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
    '6xl': '60px',
    '7xl': '68px',
  },

  fontWeight: {
    regular: 400,
    medium: 500,
    bold: 700,
  },

  lineHeight: {
    tight: '120%',
    normal: '140%',
    relaxed: '160%',
    loose: '180%',
  },

  letterSpacing: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.02em',
  },

  // Pre-composed text styles
  styles: {
    heading1: {
      fontSize: '68px',
      fontWeight: 700,
      lineHeight: '140%',
      letterSpacing: '0',
    },
    heading2: {
      fontSize: '48px',
      fontWeight: 700,
      lineHeight: '120%',
    },
    heading3: {
      fontSize: '36px',
      fontWeight: 700,
      lineHeight: '120%',
    },
    heading4: {
      fontSize: '24px',
      fontWeight: 700,
      lineHeight: '120%',
    },
    body: {
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: '160%',
    },
    bodySmall: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: '160%',
    },
    caption: {
      fontSize: '12px',
      fontWeight: 400,
      lineHeight: '160%',
    },
    button: {
      fontSize: '16px',
      fontWeight: 700,
      lineHeight: '120%',
      letterSpacing: '0.02em',
    },
  },
};

export default typography;
