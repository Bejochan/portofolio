import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://adnanoktar.vercel.app',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
});
