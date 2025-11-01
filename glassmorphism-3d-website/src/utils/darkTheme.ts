// Enhanced dark theme color palette for Glassmorphism × 3D Design
export const darkThemeColors = {
  // Enhanced Dark Backgrounds
  background: {
    base: {
      dark: '#0a0a0a',        // Deep black
      elevated: '#111111',     // Slightly lighter black
      surface: '#141414',      // Card surfaces
      overlay: '#1a1a1a',      // Overlays
    },
    gradients: {
      dark: 'linear-gradient(180deg, #0a0a0a 0%, #111111 100%)',
      surface: 'linear-gradient(180deg, #141414 0%, #1a1a1a 100%)',
      glass: 'linear-gradient(135deg, rgba(20, 20, 20, 0.8) 0%, rgba(26, 26, 26, 0.6) 100%)'
    }
  },

  // Enhanced Glass Effects for Dark Mode
  glass: {
    overlay: {
      primary: 'rgba(30, 30, 30, 0.6)',     // More opaque for better contrast
      secondary: 'rgba(40, 40, 40, 0.4)',   // Subtle overlay
      tertiary: 'rgba(50, 50, 50, 0.3)',    // Lightest glass
      strong: 'rgba(20, 20, 20, 0.8)',      // Strong glass effect
    },
    border: {
      primary: 'rgba(255, 255, 255, 0.15)',   // Brighter borders for dark mode
      secondary: 'rgba(255, 255, 255, 0.08)', // Subtle borders
      glow: 'rgba(0, 122, 255, 0.3)',        // Accent glow
    },
    backdrop: {
      blur: {
        subtle: 'blur(10px)',
        standard: 'blur(15px)',
        strong: 'blur(25px)',
        navigation: 'blur(20px)',
      }
    }
  },

  // Enhanced Text Colors for Dark Mode
  text: {
    primary: '#f5f5f7',        // Brighter for better contrast
    secondary: '#a3a3a7',      // Enhanced secondary text
    tertiary: '#8e8e93',       // Tertiary text
    muted: '#6d6d70',          // Muted text
    inverted: '#0a0a0a',       // Inverted text for light elements
  },

  // Enhanced Accent Colors for Dark Mode
  accent: {
    primary: '#007AFF',        // iOS Blue (works well on dark)
    secondary: '#8B5CF6',      // Purple (purple accent)
    tertiary: '#30D158',       // iOS Green
    quaternary: '#FF9500',     // iOS Orange
    
    // Enhanced glow effects
    glow: {
      blue: 'rgba(0, 122, 255, 0.6)',
      purple: 'rgba(139, 92, 246, 0.6)',
      green: 'rgba(48, 209, 88, 0.6)',
      orange: 'rgba(255, 149, 0, 0.6)',
    },
    
    // Hover states
    hover: {
      blue: '#0056CC',
      purple: '#7C3AED',
      green: '#28A745',
      orange: '#E07B00',
    }
  },

  // Enhanced 3D Effects for Dark Mode
  effects: {
    shadow: {
      soft: '0 4px 16px rgba(0, 0, 0, 0.4)',
      medium: '0 8px 32px rgba(0, 0, 0, 0.5)',
      strong: '0 16px 48px rgba(0, 0, 0, 0.6)',
      glow: '0 0 24px rgba(0, 122, 255, 0.4)',
    },
    depth: {
      background: 'translateZ(-100px)',
      midground: 'translateZ(-50px)',
      foreground: 'translateZ(50px)',
      floating: 'translateZ(100px)',
    }
  },

  // Interactive States for Dark Mode
  interactive: {
    hover: {
      glass: 'rgba(50, 50, 50, 0.6)',
      button: '#0056CC',
      link: '#0056CC',
    },
    focus: {
      outline: 'rgba(0, 122, 255, 0.5)',
      ring: '0 0 0 2px rgba(0, 122, 255, 0.3)',
    },
    active: {
      glass: 'rgba(60, 60, 60, 0.8)',
      button: '#004499',
    }
  }
}

// Performance optimizations for dark mode
export const darkThemePerformance = {
  // Reduced animation for performance on lower-end devices
  animations: {
    enabled: true,
    reducedMotion: false,
    hardwareAcceleration: true,
  },
  
  // Optimized backdrop filters
  backdropFilters: {
    enabled: true,
    fallbackOpacity: 0.8, // Higher opacity when blur is not supported
  },
  
  // GPU acceleration hints
  gpuHints: {
    transform3d: true,
    willChange: 'auto', // Only when needed
    backfaceVisibility: 'hidden',
  }
}

// WCAG 2.1 AA+ contrast ratios for dark mode
export const darkThemeAccessibility = {
  contrast: {
    primary: '#f5f5f7',        // 21:1 contrast on dark backgrounds
    secondary: '#a3a3a7',      // 7.3:1 contrast
    accent: '#007AFF',         // 4.8:1 contrast (AA compliant)
    focus: '#0056CC',          // High contrast focus indicators
  },
  
  // Enhanced focus indicators
  focus: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '#0056CC',
    outlineOffset: '2px',
  }
}