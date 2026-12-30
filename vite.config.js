import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative URLs, so the same build works on GitHub Pages (sub-path) and Netlify (root).
  base: './',
  // Netlify was set up for Create React App, which builds into `build`.
  build: { outDir: 'build' },
});
