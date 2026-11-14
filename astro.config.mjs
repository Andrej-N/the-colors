import { defineConfig } from 'astro/config';

// Published as a GitHub Pages project site: https://andrej-n.github.io/the-colors/
export default defineConfig({
  site: 'https://andrej-n.github.io',
  base: '/the-colors',
  devToolbar: { enabled: false },
});
