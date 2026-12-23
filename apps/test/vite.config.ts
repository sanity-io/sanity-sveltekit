import adapter from '@sveltejs/adapter-vercel';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      adapter: adapter(),
      // Kit 3 no longer creates `$lib`. This alias keeps existing imports working.
      alias: {
        $lib: 'src/lib'
      }
    })
  ],
  server: {
    port: 3333
  }
});
