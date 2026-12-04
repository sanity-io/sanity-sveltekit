import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import svelteConfig from './svelte-config.js';

export default defineConfig({
  plugins: [sveltekit(svelteConfig)],

  test: {
    include: ['src/**/*.{test,spec}.{js,ts}'],
    passWithNoTests: true,
    typecheck: {
      enabled: true,
      include: ['src/**/*.test-d.ts'],
      tsconfig: './tsconfig.json'
    }
  }
});
