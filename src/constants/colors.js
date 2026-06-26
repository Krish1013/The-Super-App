/**
 * Design tokens — Color palette extracted from Figma
 * Used as the single source of truth across the application
 */

export const colors = {
  // Core backgrounds
  background: {
    primary: '#1E1E2E',
    secondary: '#292929',
    card: '#2A2A3C',
    input: '#292929',
    overlay: 'rgba(0, 0, 0, 0.6)',
    glass: 'rgba(42, 42, 60, 0.7)',
  },

  // Brand colors
  brand: {
    primary: '#11B800',
    primaryHover: '#0EA300',
    primaryLight: 'rgba(17, 184, 0, 0.15)',
    accent: '#00D4FF',
    logo: '#11B800',
  },

  // Text
  text: {
    primary: '#FFFFFF',
    secondary: '#A0A0B2',
    muted: '#6B6B80',
    error: '#FF4D4D',
    success: '#11B800',
    warning: '#FFB800',
    link: '#11B800',
  },

  // Category card backgrounds
  category: {
    action: '#FF6B00',
    drama: '#B388FF',
    romance: '#4CAF50',
    thriller: '#F44336',
    western: '#8D6E63',
    horror: '#9C27B0',
    fantasy: '#E91E63',
    music: '#FF4081',
    fiction: '#F44336',
  },

  // State colors
  state: {
    error: '#FF4D4D',
    errorBg: 'rgba(255, 77, 77, 0.1)',
    success: '#11B800',
    successBg: 'rgba(17, 184, 0, 0.1)',
    warning: '#FFB800',
    warningBg: 'rgba(255, 184, 0, 0.1)',
    info: '#00D4FF',
    infoBg: 'rgba(0, 212, 255, 0.1)',
  },

  // Borders
  border: {
    default: '#3A3A4C',
    selected: '#11B800',
    error: '#FF4D4D',
    focus: '#11B800',
  },

  // Gradients
  gradient: {
    profileCard: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    heroOverlay: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.8) 100%)',
    greenButton: 'linear-gradient(135deg, #11B800 0%, #0EA300 100%)',
    glassBorder: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
  },
};

export default colors;
