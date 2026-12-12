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
| `yarn deploy`  | Build and publish `./dist/` to the `live` branch |

Merging into `master` deploys automatically via GitHub Actions; `yarn deploy` is
only needed for a local, out-of-band publish. Pull requests run the same build
(`Build` workflow) so a broken change fails before it can be merged.

## Project structure

```text
.
├── public/          # Static assets served as-is (images, video, menus, favicon, CNAME)
├── src/
│   ├── components/  # Reusable UI components (Card, Divider, ...)
│   ├── layouts/     # Page shell (document head, global styles, font)
│   ├── lib/         # Base-path helpers for public asset URLs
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

`package.json` declares `engines.node` as `>=22.23.4` (the minimum Astro 7
supports). CI builds with Node.js 24.

## Deployment

Every push to `master` builds the site and publishes `dist/` to the `live`
branch through the `Deploy` workflow
(`.github/workflows/deploy.yml`); it can also be started manually from the
Actions tab. `yarn deploy` does the same from your machine with `gh-pages`, for
when you need to publish without a merge.

GitHub Pages publishes the `live` branch at the apex domain
`https://ilcontadino.se/`, because `public/CNAME` contains `ilcontadino.se`.

Two details keep that working:

- Jekyll must stay off. GitHub Pages runs Jekyll on branch deployments, and
  Jekyll skips any directory whose name starts with an underscore, so Astro's
  `_astro/` (all CSS and fonts) would 404 and the page would render unstyled.
  The workflow's deploy action writes `.nojekyll` by itself; the local script
  passes `--nojekyll` explicitly.
- `public/CNAME` must stay in the repo. Both deploys replace the whole branch on
  every publish, so a `CNAME` file added by the GitHub UI would be deleted by the
  next deploy and the custom domain lost.

Because the domain is served from its root, `base` is `"/"` in
`astro.config.mjs`. Astro prefixes the assets it generates on its own, but files
in `public/` are copied verbatim, so their URLs go through `assetUrl()` from
`src/lib/asset-url.js` (and `$asset-base` in `styles.scss`). That keeps the build
correct if the site ever moves back to a subpath; a hardcoded `/foo.webp` would
silently break in that case.

`dist/` is built for the root, so a plain static server is enough to check it:

```shell
cd dist && python3 -m http.server
# then open http://localhost:8000
```

### DNS for the apex domain

An apex domain cannot use a `CNAME` record, because DNS does not allow a CNAME at
a zone apex. Point `ilcontadino.se` at GitHub Pages with `A` records:

```text
ilcontadino.se.  A  185.199.108.153
ilcontadino.se.  A  185.199.109.153
ilcontadino.se.  A  185.199.110.153
ilcontadino.se.  A  185.199.111.153
```

or a single `ALIAS`/`ANAME` record to `rojandinc.github.io` if the DNS provider
supports it, plus optional `AAAA` records for IPv6. `ilcontadino.se` currently
resolves to `185.189.49.214`, which serves the old Gatsby site, so those records
have to be replaced rather than added to.

For `www.ilcontadino.se`, a `CNAME` record pointing at `rojandinc.github.io` is
correct; GitHub then redirects between the apex and `www` automatically.

Order matters on cutover: GitHub Pages only claims the domain once `CNAME` is
published, and until DNS resolves to GitHub the apex URL will not load, so expect
a short outage. Enable **Enforce HTTPS** in the repository's Pages settings after
the certificate has been issued.

### Verifying the domain

Verify `ilcontadino.se` in the account's Pages settings before cutover. It stops
another GitHub account from registering the domain, which would make this site
unreachable.
