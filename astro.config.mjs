import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.fotins.com',
  build: {
    format: 'directory',
  },
  redirects: {
    '/home': '/',
  },
});
