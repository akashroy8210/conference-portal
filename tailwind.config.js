/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./content/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFFDF0',
        white: '#FFFFFF',
        iceBlue: '#EEF7FF',
        skyBlue: '#B9DDF7',
        primaryBlue: '#1769D5',
        deepBlue: '#0D4FA8',
        navy: '#092F5B',
        ink: '#102B4E',
        slate: '#536B85',
        borderBlue: '#D9E6F2',
        
        // Brand aliases
        brand: {
          blue: '#1769D5',
          blueHover: '#0D4FA8',
          lightBlue: '#B9DDF7',
          navy: '#092F5B',
          darkNavy: '#072447',
          footerNavy: '#051933',
        },
        sky: {
          light: '#EEF7FF',
          medium: '#B9DDF7',
          DEFAULT: '#B9DDF7',
          dark: '#1769D5',
        },
        bentoSky: '#EEF7FF',
        bentoSkyBorder: '#D9E6F2',
        line: '#D9E6F2',
        charcoal: '#102B4E',
      },
      fontFamily: {
        oswald: ['var(--font-oswald)', 'Oswald', 'sans-serif'],
        display: ['var(--font-display)', 'Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      borderRadius: {
        '3xl': '24px',
        '2xl': '18px',
        'xl': '14px',
      },
      boxShadow: {
        'nav': '0 4px 20px rgba(9, 47, 91, 0.05)',
        'card': '0 4px 18px rgba(9, 47, 91, 0.04)',
        'card-hover': '0 12px 30px rgba(9, 47, 91, 0.08)',
        'button': '0 4px 14px rgba(23, 105, 213, 0.28)',
      },
    },
  },
  plugins: [],
};
