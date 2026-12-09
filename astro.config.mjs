import { defineConfig } from "astro/config"

// The site is published at its own apex domain (https://ilcontadino.se/) through
// GitHub Pages, so it is served from the domain root. Keep this as the single
// source of truth: URLs for files in `public/` are built from it in
// `src/lib/asset-url.js` and `$asset-base` (injected below), so moving to a
// subpath again only means changing this value.
const base = "/"

// Prefix for public assets in CSS. Avoids "//" when base is the domain root.
const basePrefix = `${base.replace(/\/+$/, "")}/`

export default defineConfig({
  site: "https://ilcontadino.se",
  base,
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Lets styles.scss point at public images with the base prefix.
          additionalData: `$asset-base: "${basePrefix}";`,
          // Bulma 1.0.4 still uses Sass's deprecated global if() function.
          // Only silence warnings coming from dependencies.
          quietDeps: true,
        },
      },
    },
  },
})
