import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: '#fef8ee',
          100: '#fdefd7',
          200: '#fadcae',
          300: '#f6c27b',
          400: '#f19d46',
          500: '#ed7e21',
          600: '#de6317',
          700: '#b84a15',
          800: '#923b18',
          900: '#763216',
          950: '#401709',
        },
        india: {
          orange: '#FF9933',
          white: '#FFFFFF',
          green: '#138808',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'india-gradient': 'linear-gradient(to right, #FF9933, #FFFFFF, #138808)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
};
export default config;

