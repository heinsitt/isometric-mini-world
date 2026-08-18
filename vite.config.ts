import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// Detect if running on GitHub Actions or Vercel
const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  // Use subpath for GitHub Pages, root path for Vercel / Local
  base: isGitHubPages ? '/isometric-mini-world/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});