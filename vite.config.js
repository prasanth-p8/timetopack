import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work from any folder or sub-path (Netlify, Vercel, GitHub Pages, cPanel).
export default defineConfig({
  plugins: [react()],
  base: './',
});
