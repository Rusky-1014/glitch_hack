/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background colors - soft, neutral
        background: {
          DEFAULT: '#F8FAFB',
          dark: '#E8ECEF',
          card: '#FFFFFF',
        },
        // Primary brand color - calm blue/teal
        primary: {
          50: '#E6F7F7',
          100: '#CCEFEF',
          200: '#99DFDF',
          300: '#66CFCF',
          400: '#33BFBF',
          500: '#00AFAF', // Main primary
          600: '#008C8C',
          700: '#006969',
          800: '#004646',
          900: '#002323',
        },
        // Risk level colors
        risk: {
          safe: '#10B981',      // Green - Safe/Low risk
          low: '#10B981',
          caution: '#F59E0B',   // Yellow/Orange - Medium/Caution
          medium: '#F59E0B',
          danger: '#EF4444',    // Red - High/Danger
          high: '#EF4444',
        },
        // Text colors
        text: {
          primary: '#1F2937',
          secondary: '#6B7280',
          muted: '#9CA3AF',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.06)',
        'soft-md': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 8px 24px rgba(0, 0, 0, 0.10)',
      },
      borderRadius: {
        'DEFAULT': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
      },
    },
  },
  plugins: [],
}
