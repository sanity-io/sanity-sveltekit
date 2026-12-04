import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import svelteConfig from './svelte-config.js';

export default defineConfig({
  plugins: [tailwindcss(), sveltekit(svelteConfig)],
  server: {
    port: 3333
  }
});
