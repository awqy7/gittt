/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        primary: '#FFD700', // Dourado
        secondary: '#00FF00', // Verde
        accent: '#FFA500', // Laranja
        text: '#FFFFFF',
        textMuted: '#888888',
        surface: '#111111',
        surfaceLight: '#222222',
        error: '#FF4444',
        success: '#00FF00',
        warning: '#FFA500',
        gold: {
          50: '#FFFBF0',
          100: '#FFF4CC',
          200: '#FFE999',
          300: '#FFDD66',
          400: '#FFD233',
          500: '#FFD700',
          600: '#E6C200',
          700: '#CCAD00',
          800: '#B39900',
          900: '#998500',
        },
        green: {
          50: '#F0FFF0',
          100: '#CCFFCC',
          200: '#99FF99',
          300: '#66FF66',
          400: '#33FF33',
          500: '#00FF00',
          600: '#00E600',
          700: '#00CC00',
          800: '#00B300',
          900: '#009900',
        },
        led: {
          red: '#FF0000',
          green: '#00FF00',
          blue: '#0000FF',
          yellow: '#FFFF00',
          purple: '#800080',
          cyan: '#00FFFF',
        }
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'led-glow': 'led-glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'led-glow': {
          '0%': { boxShadow: '0 0 5px #FF0000, 0 0 10px #FF0000, 0 0 15px #FF0000' },
          '100%': { boxShadow: '0 0 10px #FF0000, 0 0 20px #FF0000, 0 0 30px #FF0000' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
