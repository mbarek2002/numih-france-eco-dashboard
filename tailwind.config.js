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
        'medical-blue': '#2563eb',
        'eco-green': '#10b981',
        'deep-navy': '#0f172a',
        'dark-bg': '#121212',
      },
    },
  },
  plugins: [],
}

