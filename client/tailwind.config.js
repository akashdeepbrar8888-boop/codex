export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        jarvis: {
          bg: '#030712',
          panel: 'rgba(15, 23, 42, 0.75)',
          border: 'rgba(14, 40, 84, 0.48)'
        }
      },
      boxShadow: {
        glow: '0 0 45px rgba(14, 211, 255, 0.18)',
        panel: '0 20px 60px rgba(0, 0, 0, 0.35)'
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 2.5s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(56, 189, 248, 0.25)' },
          '50%': { boxShadow: '0 0 40px rgba(56, 189, 248, 0.5)' }
        }
      }
    }
  },
  plugins: []
};
