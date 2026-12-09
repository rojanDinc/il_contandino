import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://ilcontadino.se',
  // If this site is served from a subpath (for example a GitHub Pages project
  // site), uncomment the line below and prefix public asset URLs with the same
  // base.
  // base: '/il_contandino',
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bulma 1.0.4 still uses Sass's deprecated global if() function.
          // Only silence warnings coming from dependencies.
          quietDeps: true,
        },
      },
    },
  },
})
