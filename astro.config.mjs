import { defineConfig, sharpImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://ericxu1070.github.io',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  // Keeps thin colored plot lines from picking up a halo.
  image: { service: sharpImageService({ webp: { smartSubsample: true } }) },
});
