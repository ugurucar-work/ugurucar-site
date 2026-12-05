import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { TL_NAME, TL_ORIGIN } from '../../lib/tierlist';
export async function GET() {
  const lists = (await getCollection('tierlists', ({ data }) => !data.draft)).sort((a, b) => b.data.updatedDate - a.data.updatedDate);
  return rss({
    title: TL_NAME,
    description: 'Ranked S to C tier lists of the best apps, with real prices and honest pros and cons.',
    site: TL_ORIGIN,
    items: lists.map((l) => ({ title: l.data.h1, description: l.data.description, pubDate: l.data.updatedDate, link: `${TL_ORIGIN}/${l.id}/`, categories: [l.data.category] })),
  });
}
