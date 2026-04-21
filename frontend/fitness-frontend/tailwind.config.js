/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 50px -25px rgba(34, 197, 94, 0.45)',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        fitforge: {
          primary: '#16a34a',
          secondary: '#0ea5e9',
          accent: '#f97316',
          neutral: '#0f172a',
          'base-100': '#0b1220',
          'base-200': '#111827',
          'base-300': '#1f2937',
          info: '#38bdf8',
          success: '#22c55e',
          warning: '#f59e0b',
          error: '#ef4444',
        },
      },
    ],
  },
}
