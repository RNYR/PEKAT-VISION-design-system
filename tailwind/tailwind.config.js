/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        pkv: {
          bg: 'rgb(3, 46, 63)',
          accent: 'rgb(10, 153, 209)',
          card: 'rgb(247, 250, 253)',
          text: {
            primary: 'rgba(3, 46, 63, 0.95)',
            secondary: 'rgba(3, 46, 63, 0.7)',
            muted: 'rgba(3, 46, 63, 0.5)',
          },
          border: 'rgba(0, 0, 0, 0.12)',
          error: '#e06666',
          success: '#93c47d',
        },
        status: {
          feas: '#93c47d',
          devel: '#8faadc',
          sales: '#CC99FF',
          onsite: '#ffd966',
          loaned: '#e06666',
        },
      },
      fontFamily: {
        pkv: ['Montserrat', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        'pkv-sm': '6px',
        'pkv-md': '8px',
        'pkv-lg': '10px',
        'pkv-xl': '14px',
        'pkv-2xl': '18px',
        'pkv-full': '999px',
      },
      boxShadow: {
        'pkv-sm': '0 4px 14px rgba(0,0,0,0.06)',
        'pkv-md': '0 10px 20px rgba(0,0,0,0.15)',
        'pkv-lg': '0 20px 40px rgba(0,0,0,0.28)',
        'pkv-xl': '0 20px 40px rgba(0,0,0,0.4)',
      },
      maxWidth: {
        content: '1900px',
      },
    },
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        '.btn-primary': {
          backgroundColor: 'rgb(10, 153, 209)',
          color: '#ffffff',
          padding: '0.5rem 1rem',
          borderRadius: '8px',
          fontWeight: '600',
          transition: 'background-color 0.2s ease',
          '&:hover': {
            backgroundColor: 'rgb(8, 130, 180)',
          },
        },
        '.btn-secondary': {
          backgroundColor: 'transparent',
          color: 'rgb(10, 153, 209)',
          padding: '0.5rem 1rem',
          borderRadius: '8px',
          fontWeight: '600',
          border: '1px solid rgb(10, 153, 209)',
          transition: 'background-color 0.2s ease',
          '&:hover': {
            backgroundColor: 'rgba(10, 153, 209, 0.1)',
          },
        },
        '.card': {
          backgroundColor: 'rgb(247, 250, 253)',
          borderRadius: '10px',
          boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
          padding: '1.5rem',
        },
      });
    },
  ],
};
