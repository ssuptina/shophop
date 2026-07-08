/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'vintage-navy': '#001f3f', // blue-950
        'vintage-red': '#8B0000',  // red-800
      }
    },
  },
  plugins: [],
}