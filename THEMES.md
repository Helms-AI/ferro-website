# Public themes

The website includes a gallery at `#/themes`. The optional standalone build also opens the gallery at `/`. Both use `#/themes/{author}/{slug}` for shareable links. The gallery requests only the approved catalog. Details verify the package size, SHA-256, identity, fields and token references before offering the original bytes for download.

## Standalone catalog

With Node 24 and the locked dependencies installed, run `npm run build:gallery`. The static directory is `dist-gallery/`. It contains the entry page, stylesheet and JavaScript bundle. It uses no remote fonts, tracking or other website assets.

Serve this directory at the origin root. Route same-origin GET requests for `/v1/catalog.json` and `/v1/themes/{author}/{slug}/{version}/theme.ferro-theme.json` to the public registry before any HTML fallback. Return the original bytes directly. Redirects are rejected and credentials are omitted. The standalone client ignores `VITE_FERRO_THEME_REGISTRY_URL`. No catalog snapshot or theme packages ship in the build.

The build embeds the [Ferro theme v0.4.0 engine](https://github.com/Helms-AI/ferro-theme/releases/tag/v0.4.0). The first build requires GitHub CLI access to the release. The build helper verifies the pinned SHA-256 on every read and caches inputs under `node_modules/.theme-v0.4.0/`. For offline builds, put the verified `theme.wasm` there ahead of time. The schema and Midnight example are only needed for the release tests.

The engine checks all variants in the original file. Its preview export returns the first palette. A first variant with empty tokens uses the approved catalog preview. Further modes get separate local engine calls to resolve inherited colors against their own bases. An invalid result or engine failure blocks download.

## Website integration

The regular `npm run build` produces `dist/` independently. It uses the TypeScript validator. Set `VITE_FERRO_THEME_REGISTRY_URL` to the public HTTPS base URL without `/v1` for a separate registry, or leave it unset for same-origin requests. A separate registry must allow browser GET requests from the website origin.

The first mode uses the catalog preview. When subsequent modes omit colors, the website labels the missing values as inherited and uses site colors for those swatches.

## Local checks

Run `npm test` for registry tests, `npm run test:browser` for the regular site and `npm run test:gallery` for the standalone build, released schema and engine. Both browser suites require Playwright Chromium. They serve production files on loopback and intercept registry requests locally. To check a copied build, set `GALLERY_DIR` to the copy and run `node --test tests/gallery.release.ts`.
