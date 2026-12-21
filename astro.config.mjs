import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://benulmer-webdesign.de',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/danke/') && !page.includes('/start/'),
      i18n: undefined,
      lastmod: new Date(),
      changefreq: 'monthly',
    }),
  ],
});
