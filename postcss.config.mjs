// Tailwind 3 branché directement sur PostCSS (l'intégration @astrojs/tailwind ne prend pas en charge Astro 7).
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
