// Files in `public/` are copied to the build output untouched, so Astro cannot
// prefix their URLs. GitHub Pages serves this site from a subpath
// (`/il_contandino`), therefore every reference to a public file has to be
// built from the configured base instead of assuming the domain root.
const base = import.meta.env.BASE_URL.replace(/\/+$/, "")

// "/favicon.ico" -> "/il_contandino/favicon.ico" (or unchanged when base is "/").
export const assetUrl = path => `${base}${path}`

// "/il_contandino/contact" -> "/contact", so links and canonicals stay
// independent of the hosting subpath.
export const withoutBase = pathname =>
  pathname.startsWith(base) ? pathname.slice(base.length) || "/" : pathname
