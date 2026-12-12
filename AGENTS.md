# AGENTS.md

## Project

- Single-page static restaurant site built with Astro 7, Bulma 1.0, and vanilla JS in Astro `<script>` tags. There is no React, test suite, lint, or typecheck.
- Use Yarn 1 (`yarn.lock`). `engines.node` in `package.json` requires Node `>=22.23.4`; CI builds with Node 24 and there is no local version pin.
- `src/pages/index.astro` is the only route; page sections live in `src/partials/`, reusable UI in `src/components/`.

## Commands

- `yarn dev` serves at `http://localhost:4321` with `--host`.
- `yarn build` writes `dist/`; verify changes with this. `dist/` is built for the domain root, so `cd dist && python3 -m http.server` works for a quick check.
- `.github/workflows/build.yml` runs `yarn install --frozen-lockfile` and `yarn build` on every PR to `master`. It should be a required status check, so a red build blocks merging.
- `yarn preview` serves the production build at `http://localhost:4321/`, matching the deployed site.
- `yarn format` runs Prettier (Astro plugin, no semicolons).
- `yarn deploy` builds and pushes `dist/` to the remote `live` branch via `gh-pages`, for a local publish without a merge. Its `--nojekyll` flag is required: GitHub Pages runs Jekyll on branch deployments, and Jekyll silently drops directories whose names start with `_` (i.e. Astro's `_astro/`), which leaves the page with no CSS.
- Do not audit Lighthouse against `yarn dev`: Vite and the Astro dev toolbar dominate the results. Audit `yarn build && yarn preview` instead.

## Non-obvious constraints

- `src/styles/styles.scss` imports Bulma modularly. Only `base`, `card`, `navbar`, `title`, `content`, `image`, `columns`, `container`, `hero`, `footer`, and the light theme are present. Import the specific `bulma/sass/...` module before using another Bulma component; do not restore the full `bulma/sass` entry.
- The site is intentionally light-only (`data-theme="light"`, `color-scheme: light`, only `themes/light` + `setup`). Do not re-add the full themes module or dark mode.
- Only these Bulma helpers are defined locally: `has-text-centered`, `has-text-weight-bold`, `has-text-white`, `is-size-1/3/4`, `is-clipped`. Add explicit CSS for any other helper class.
- Body copy uses the system sans stack configured through `$family-primary`. Satisfy is only for `.has-custom-font` / `.big-title`; do not set `body { font-family: Satisfy }`.
- The hero navbar is controlled by the inline script in `Hero.astro`: `.is-transparent` stays on while the hero overlaps the navbar. Its solid white background uses `#hero-navbar:not(.is-transparent)`, and the burger color overrides are in `styles.scss`. Keep both sides in sync.
- Card/menu images are the `.webp` derivatives in `public/`; JPEGs are kept as originals. Card images are real `<img loading="lazy">` elements inside Bulma's `.image.is-4by3` and rely on the `object-fit: cover` rule.
- Menu links point to `/drinks.pdf` and `/food.pdf`; the pizza link was intentionally removed.
- `src/partials/Header.astro` and `src/components/Form.astro` are currently unused. If the form is re-enabled, also import `bulma/sass/form` and `bulma/sass/elements/button`.
- Canonical URL, meta description, and the font preload live in `BaseLayout.astro`. `site` is `https://ilcontadino.se` and that apex domain is where the site is published (GitHub Pages project site, served from the domain root), so `base` is `/`.
- `.astro/` and `dist/` are generated and ignored. `public/` is source and must stay tracked.
- Deployment is automated: `.github/workflows/deploy.yml` builds on every push to `master` and publishes `dist/` to `live` with `peaceiris/actions-gh-pages`, which writes `.nojekyll` itself. Prefer a merge over running `yarn deploy` locally, and only run it when explicitly asked.
- `public/CNAME` holds `ilcontadino.se` and is what makes GitHub Pages serve this repository at the apex domain. Both `yarn deploy` and the Actions workflow replace the whole branch on every publish, so the domain only survives because the file ships in `dist/`; never rely on the `CNAME` commit the GitHub UI creates.
- `base` is the single source of truth for the hosting path (currently `/` for the apex domain). A subpath deployment (e.g. the old `rojandinc.github.io/il_contandino/`) only needs `base` changed, plus `--cname`/`public/CNAME` removed or adjusted.
- Files in `public/` are copied verbatim, so Astro does not prefix them. Reference them through `assetUrl()` (`src/lib/asset-url.js`) in `.astro` files and `#{$asset-base}` in `styles.scss`, never as bare `"/foo.webp"` strings. A hardcoded `/foo.webp` looks fine today because the site is root-hosted, but silently 404s the moment it is served from a subpath.
