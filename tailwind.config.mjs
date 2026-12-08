/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        forest: '#2F5A2E',
        olive: '#6E8B4E',
        cream: '#F6EFC9',
        sand: '#E9DC9A',
        cornflower: '#7FB6D5',
        mallow: '#C98BB3',
        dandelion: '#E3B52F',
        sparrow: '#B07A3F',
      },
      fontFamily: {
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        display: ['Lexend', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
