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
export const appSlug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
// App icons from each app's App Store listing (public/tl/icons).
const ICONS = new Set(['lalami', 'yousician', 'simply-sing', 'sing-sharp', 'erol-singer-s-studio', 'vocalista', 'smule', 'singeo', 'swiftscales']);
export const iconFor = (n: string) => (ICONS.has(appSlug(n)) ? `/tl/icons/${appSlug(n)}.jpg` : undefined);
// Lalami's own screenshots, shown in its section of every list.
export const LALAMI_SHOTS = [
  { src: '/tl/shots/lalami-today.webp', alt: 'Lalami Today screen with the daily practice plan' },
  { src: '/tl/shots/lalami-lesson.webp', alt: 'A Lalami breathing lesson with a diagram' },
  { src: '/tl/shots/lalami-sing.webp', alt: 'Live pitch line while singing a five-note scale in Lalami' },
  { src: '/tl/shots/lalami-results.webp', alt: 'Lalami results screen with a score of 89' },
  { src: '/tl/shots/lalami-coach.webp', alt: 'Lalami AI coach report after a unit' },
];
export const ogFor = (id: string) => `/og/tl/${id}.jpg`;
