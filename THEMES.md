# Public themes

The website includes a gallery at `#/themes`. The optional standalone build also opens the gallery at `/`. Both use `#/themes/{author}/{slug}` for shareable links. The gallery requests only the approved catalog. Details verify the package size, SHA-256, identity, fields and token references before offering the original bytes for download.

## Standalone catalog

Run `npm run build:gallery` to produce the gallery alone in `dist-gallery/`. It contains the entry page, stylesheet and JavaScript bundle. It uses no remote fonts, tracking or other website assets. The standalone client ignores `VITE_FERRO_THEME_REGISTRY_URL`.

The build embeds the [Ferro theme v0.5.0 engine](https://github.com/Helms-AI/ferro-theme/releases/tag/v0.5.0). The first build requires GitHub CLI access to the release. The build helper verifies the pinned SHA-256 on every read and caches inputs under `node_modules/.theme-v0.5.0/`. For offline builds, put the verified `theme.wasm` there ahead of time. The schema and Midnight example are only needed for the release tests.

`validated_theme_preview_json` runs all 17 checks on every variant before returning the first palette. A first variant with empty tokens uses the approved catalog preview. Further modes get separate local engine calls to resolve inherited colors against their own bases. An invalid result or engine failure blocks download.

## Assemble the official static site

Use Node 24, npm, GitHub CLI, `shasum` and `tar`. From the repository root, build the gallery and combine it with the [official assets v0.2.0](https://github.com/Helms-AI/ferro-theme-registry/releases/tag/v0.2.0) in a fresh directory. The catalog archive has its own version independent of the engine.

```sh
set -eu
npm ci
npm run build:gallery
stage="$(mktemp -d)"
mkdir "$stage/site"
cp -R dist-gallery/. "$stage/site/"
gh release download v0.2.0 -R Helms-AI/ferro-theme-registry \
  -p official-assets-v0.2.0.tar.gz -D "$stage"
(
  cd "$stage"
  printf '%s  %s\n' 6d19f991a84707376eee352a61e0e1c2b1d7462e0b98f77dc5f47ef35f0234c1 \
    official-assets-v0.2.0.tar.gz | shasum -a 256 -c -
  tar -xzf official-assets-v0.2.0.tar.gz -C site v1 _headers
)
```

### Delivery on themes.ferro-framework.dev

For the `ferro-theme-catalog` Worker, append these rules once to the staged `_headers` after extracting the v1 rules. Keep the leading blank line. On this domain, `no-transform` prevents Cloudflare from injecting an analytics script that the gallery’s Content Security Policy blocks. Leave the release archive, gallery files and their hashes unchanged.

```sh
cat >> "$stage/site/_headers" <<'HEADERS'

/
  Cache-Control: public, no-transform, max-age=0, must-revalidate

/index.html
  Cache-Control: public, no-transform, max-age=0, must-revalidate
HEADERS

./node_modules/.bin/vite preview --host 127.0.0.1 --outDir "$stage/site"
```

Open the printed loopback URL and check all eight themes, including `/#/themes/ferro/midnight`. Serve only `$stage/site/` at the origin root. Keep `index.html`, `assets/`, `v1/` and `_headers` side by side. The static host should honor `_headers` for catalog revalidation and immutable versioned packages. Vite preview checks the files locally without applying those hosting rules.

Serve `/v1/catalog.json` and `/v1/themes/{author}/{slug}/{version}/theme.ferro-theme.json` directly as same-origin static files before any HTML fallback. Preserve the original bytes. The client rejects redirects and omits credentials. The public site needs no private backend, community submission endpoint, authentication or secrets.

### Smoke check the custom domain

Stop the local preview and use the same shell and staging directory. Request both HTML paths with a browser’s `Accept` header. Allow the canonical redirect from `/index.html` to `/`. Both decoded responses must match the staged HTML byte for byte. Check the SHA-256 digests of the scripts, styles, catalog and eight packages. Keep the digest file and downloaded copies outside the public directory.

```sh
origin=https://themes.ferro-framework.dev
check="$(mktemp -d "$stage/check.XXXXXX")"
for html_path in / /index.html; do
  curl -fsSL --max-redirs 1 --compressed -H 'Accept: text/html' \
    "$origin$html_path" -o "$check/index.html"
  cmp "$stage/site/index.html" "$check/index.html"
done
(
  cd "$stage/site"
  shasum -a 256 index.html assets/* v1/catalog.json v1/themes/*/*/*/*.ferro-theme.json > "$check/SHA256SUMS"
  for file in assets/* v1/catalog.json v1/themes/*/*/*/*.ferro-theme.json; do
    mkdir -p "$check/$(dirname "$file")"
    curl -fsS --compressed "$origin/$file" -o "$check/$file"
  done
  cd "$check"
  shasum -a 256 -c SHA256SUMS
)
```

In a fresh browser session, disable caching in the Network panel, reload the gallery and open Midnight. Verify `no-transform` on the HTML response, only same-origin GET requests and no CSP errors in the console. Check that the Worker serves static assets only and has no POST handler. On an isolated staging copy with the same routing, an empty `POST /v1/submissions` should return 404 or 405.

## Website integration

The regular `npm run build` produces `dist/` independently. It uses the TypeScript validator. Set `VITE_FERRO_THEME_REGISTRY_URL` to the public HTTPS base URL without `/v1` for a separate registry, or leave it unset for same-origin requests. A separate registry must allow browser GET requests from the website origin.

The first mode uses the catalog preview. When subsequent modes omit colors, the website labels the missing values as inherited and uses site colors for those swatches.

## Local checks

Run `npm test` for registry tests, `npm run test:browser` for the regular site and `npm run test:gallery` for the standalone build, released schema and engine. Both browser suites require Playwright Chromium. They serve production files on loopback and intercept registry requests locally. To check a copied build, set `GALLERY_DIR` to the copy and run `node --test tests/gallery.release.ts`.
