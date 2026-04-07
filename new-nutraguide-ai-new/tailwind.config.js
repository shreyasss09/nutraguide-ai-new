/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2A9D8F",
        'primary-dark': "#238579",
        dark: "#264653",
        clinical: "#F4F8F8",
        'clinical-light': "#EAF4F3",
        teal: {
          50: '#E8F5F3',
          100: '#D1EBE7',
          500: '#2A9D8F',
          600: '#238579',
          700: '#1B6B61',
          900: '#264653',
        }
      },
      fontFamily: {
        sans: ["'DM Sans'", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'typing-dot': 'typingDot 1.4s infinite ease-in-out',
        'pulse-soft': 'pulseSoft 2s infinite',
        'slide-in-right': 'slideInRight 0.4s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        typingDot: {
          '0%, 60%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '30%': { transform: 'translateY(-6px)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      boxShadow: {
        'clinical': '0 2px 20px rgba(42, 157, 143, 0.08)',
        'card': '0 4px 24px rgba(38, 70, 83, 0.06)',
        'chat': '0 8px 40px rgba(38, 70, 83, 0.12)',
      }
    },
  },
  plugins: [],
};
