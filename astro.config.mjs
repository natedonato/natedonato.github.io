import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://www.natedonato.com',
  integrations: [mdx()],
  // Leave whitespace in the hand-written pages alone.
  compressHTML: false,
});
