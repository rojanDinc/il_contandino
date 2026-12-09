# Il Contadino

Website for the restaurant **Il Contadino** in Hökarängen, built with [Astro](https://astro.build).

This is a single-page static site. The page is built from `.astro` components,
with a small amount of interactivity (transparent navbar, burger menu, smooth
scrolling) running as vanilla JavaScript.

## Commands

All commands are run from the root of the project:

| Command        | Action                                           |
| -------------- | ------------------------------------------------ |
| `yarn install` | Install dependencies                             |
| `yarn dev`     | Start the dev server at `http://localhost:4321`  |
| `yarn build`   | Build the production site to `./dist/`           |
| `yarn preview` | Preview the production build locally             |
| `yarn format`  | Format files with Prettier                       |
| `yarn deploy`  | Build and publish `./dist/` to the `main` branch |

## Project structure

```text
.
├── public/          # Static assets served as-is (images, video, menus, favicon)
├── src/
│   ├── components/  # Reusable UI components (Card, Divider, ...)
│   ├── layouts/     # Page shell (document head, global styles, font)
│   ├── pages/       # File-based routes (index.astro)
│   ├── partials/    # Page sections (Hero, FoodMenu, NavLinks, ...)
│   └── styles/      # Global SCSS, including Bulma
└── astro.config.mjs
```

## Performance

Astro's dev server includes Vite and the development toolbar, which add a lot
of JavaScript and serve assets uncompressed. Audit the production build instead:

```shell
yarn build
yarn preview
# then run Lighthouse against http://localhost:4321
```

## Requirements

Astro 7 requires Node.js `22.23.4` or newer. The version is pinned in
`.tool-versions` for asdf users.

## Deployment

`yarn deploy` builds the site and pushes `dist/` to the `main` branch with
`gh-pages`.

The site is configured for root hosting, so `base` is not set. If it is served
from a subpath (for example a GitHub Pages project site at
`https://<user>.github.io/il_contandino/`), enable `base` in `astro.config.mjs`
and prefix public asset URLs with the same base.
