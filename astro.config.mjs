import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://five.vercel.app', // TODO: cambiar por el dominio final
  vite: { plugins: [tailwindcss()] },
});
