import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base './' ensures seamless deployment on Vercel, Netlify, Cloudflare Pages, and GitHub Pages subpaths
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    allowedHosts: true,
  },
  preview: {
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
