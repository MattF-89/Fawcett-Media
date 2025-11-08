/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0b0c10",
        card: "#12141a",
        muted: "#d2d6db",
        goldA: "#e6c660",
        goldB: "#d4af37"
      },
      boxShadow: {
        goldring: "0 0 0 2px rgba(230,198,96,.25), 0 0 40px rgba(230,198,96,.15)",
        deep: "0 10px 30px rgba(0,0,0,.35)"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      keyframes: {
        'gold-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212,175,55,0.0)' },
          '50%': { boxShadow: '0 0 25px 4px rgba(212,175,55,0.35)' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'shimmer': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' }
        }
      },
      animation: {
        'gold-pulse': 'gold-pulse 6s ease-in-out infinite',
        'fade-up': 'fade-up .7s ease-out both',
        'shimmer': 'shimmer 2.5s linear infinite'
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(90deg, #e6c660, #d4af37)',
        'hero-bg':
          'radial-gradient(1200px 600px at 80% -10%, rgba(212,175,55,.12), transparent 60%), radial-gradient(1000px 500px at -10% 20%, rgba(230,198,96,.08), transparent 60%)'
      }
    }
  },
  plugins: []
}
