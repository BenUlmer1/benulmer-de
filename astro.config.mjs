import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.benulmer-webdesign.de',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/danke/'),
      i18n: undefined,
      lastmod: new Date(),
      changefreq: 'monthly',
    }),
  ],
});
