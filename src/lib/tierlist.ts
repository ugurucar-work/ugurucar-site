// The tier lists live on their own subdomain. In the build they sit under
// /app-tier-list/; worker.js serves that folder at the root of appreview.ugurucar.work.
export const TL_ORIGIN = 'https://appreview.ugurucar.work';
export const TL_NAME = 'App Tier List';
// Links between tier-list pages: root-relative on the subdomain, prefixed in `astro dev`.
export const tlHref = (p = '/') => (import.meta.env.DEV ? '/app-tier-list' : '') + p;
// Canonical URL for a page built at /app-tier-list/...
export const tlUrl = (buildPath: string) => TL_ORIGIN + (buildPath.replace(/^\/app-tier-list/, '') || '/');
export const catSlug = (c: string) => c.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
export const appCount = (l: { data: { tiers: { apps: unknown[] }[] } }) => l.data.tiers.reduce((n, t) => n + t.apps.length, 0);
export const topApp = (l: { data: { tiers: { tier: string; apps: { name: string }[] }[] } }) => l.data.tiers.find((t) => t.tier === 'S')?.apps[0]?.name;
