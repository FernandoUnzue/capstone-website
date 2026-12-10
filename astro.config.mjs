import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://www.capstoneside.com',
  output: 'static',
  build: {
    format: 'file',
  },
  trailingSlash: 'never',
});
