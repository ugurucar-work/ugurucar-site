import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.ugurucar.work',
  integrations: [sitemap({ filter: (page) => !page.includes('/portfolio') && !page.includes('/app-tier-list') })],
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
