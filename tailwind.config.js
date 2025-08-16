/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 70% 50%)',
        accent: 'hsl(145 70% 50%)',
        background: 'hsl(220 20% 98%)',
        surface: 'hsl(0 0% 100%)',
        border: 'hsl(220 13% 91%)',
        muted: 'hsl(220 14% 96%)',
        'muted-foreground': 'hsl(220 8.9% 46.1%)',
        destructive: 'hsl(0 84.2% 60.2%)',
        foreground: 'hsl(220.9 39.3% 11%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        lg: '24px',
        md: '16px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 2px 8px hsla(0, 0%, 0%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-out',
        'slide-in': 'slideIn 300ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}