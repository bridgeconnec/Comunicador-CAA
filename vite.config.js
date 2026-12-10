import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Compatible con rutas relativas en GitHub Pages, Vercel o Cloudflare Pages
export default defineConfig({
  plugins: [react()],
  base: './',
});
