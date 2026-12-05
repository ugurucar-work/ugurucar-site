import { getCollection } from 'astro:content';
import { TL_ORIGIN, catSlug } from '../../lib/tierlist';
// Sitemap for appreview.ugurucar.work (served at /sitemap.xml by worker.js).
export async function GET() {
  const lists = await getCollection('tierlists', ({ data }) => !data.draft);
  const latest = lists.reduce((d, l) => (l.data.updatedDate > d ? l.data.updatedDate : d), new Date(0));
  const urls = [
    { loc: TL_ORIGIN + '/', lastmod: latest },
    { loc: TL_ORIGIN + '/about/', lastmod: latest },
    ...[...new Set(lists.map((l) => l.data.category))].map((c) => ({ loc: `${TL_ORIGIN}/category/${catSlug(c)}/`, lastmod: latest })),
    ...lists.map((l) => ({ loc: `${TL_ORIGIN}/${l.id}/`, lastmod: l.data.updatedDate })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod.toISOString().slice(0, 10)}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
