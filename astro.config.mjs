import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const emGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: emGitHubPages ? 'https://mauriciioneto.github.io' : undefined,
  base: emGitHubPages ? '/eeep' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
