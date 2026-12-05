// The tier lists live on their own subdomain. In the build they sit under
// /app-tier-list/; worker.js serves that folder at the root of appreview.ugurucar.work.
export const TL_ORIGIN = 'https://appreview.ugurucar.work';
export const TL_NAME = 'App Tier List';
// Links between tier-list pages: root-relative on the subdomain, prefixed in `astro dev`.
export const tlHref = (p = '/') => (import.meta.env.DEV ? '/app-tier-list' : '') + p;
// Canonical URL for a page built at /app-tier-list/...
export const tlUrl = (buildPath: string) => TL_ORIGIN + (buildPath.replace(/^\/app-tier-list/, '') || '/');
