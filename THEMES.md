# Public themes

The root Vite app serves `#/themes` and `#/themes/{author}/{slug}`. The gallery fetches only the catalog. A detail page looks up the approved entry, checks the package size and SHA-256, and validates its v1 fields and token references. The download contains the exact verified bytes.

## Registry integration

Leave `VITE_FERRO_THEME_REGISTRY_URL` unset for same-origin requests. Route `/v1/catalog.json` and `/v1/themes/{author}/{slug}/{version}/theme.ferro-theme.json` to the registry before the single-page fallback. Until those routes serve JSON, visitors see the unavailable state.

For a separate registry, set the variable to the public HTTPS base URL at build time, excluding `/v1`. Allow browser GET requests from the website origin. The client omits credentials and rejects redirects. Catalog approval remains the registry's responsibility. The digest checks the package against that catalog.

The first variant supplies the catalog preview. Subsequent variants can omit inherited colors. When the package provides no value for one of those colors, the inspector labels it as inherited and uses site colors for the swatch.

## Local checks

Use Node 24 and the locked development dependencies. Run `npm test` for the registry and package tests, then `npm run typecheck` and `npm run test:browser`. The browser suite builds the app and requires Playwright Chromium. It serves the build on loopback, intercepts registry requests with local fixtures and blocks off-origin requests. Fixtures stay outside the production bundle.
