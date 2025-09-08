module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: "#1a1a1a", // Gallery depth for product focus
        secondary: "#2d2d2d", // Subtle interface structure
        accent: "#cd7f32", // Mechanical warmth echoing brass components
        
        // Background Colors
        background: "#ffffff", // Clean canvas for detailed imagery
        surface: "#f8f8f8", // Gentle content separation
        
        // Text Colors
        'text-primary': "#1a1a1a", // Clear hierarchy for extended reading
        'text-secondary': "#666666", // Supporting information without competition
        
        // Status Colors
        success: "#2d5a27", // Confident confirmation without celebration
        warning: "#8b4513", // Thoughtful caution matching brand warmth
        error: "#722f37", // Helpful guidance maintaining sophistication
        
        // Border Colors
        border: "#e5e5e5", // Form inputs and data table structure
        
        // Additional Shades for Flexibility
        gray: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        
        // Accent Variations
        copper: {
          100: "#f4e6d7",
          200: "#e9ccaf",
          300: "#deb387",
          400: "#d3995f",
          500: "#cd7f32", // Main accent
          600: "#a4662b",
          700: "#7b4c20",
          800: "#523315",
          900: "#29190a",
        }
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'crimson': ['Crimson Text', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      fontWeight: {
        'light': 300,
        'normal': 400,
        'medium': 500,
        'semibold': 600,
        'bold': 700,
      },
      boxShadow: {
        'interactive': '0 4px 12px rgba(26, 26, 26, 0.1)',
        'product': '0 8px 24px rgba(26, 26, 26, 0.08)',
        'gallery': '0 12px 32px rgba(26, 26, 26, 0.12)',
      },
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'mechanical': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'mechanical': 'mechanical 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        mechanical: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
}