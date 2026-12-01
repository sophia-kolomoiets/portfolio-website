import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sofiia-kolomoiets.vercel.app',
  build: { format: 'file' },
  trailingSlash: 'never',
});
