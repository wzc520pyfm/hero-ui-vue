import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    globals: false,
    include: ['packages/**/*.spec.ts', 'apps/docs/**/*.spec.ts', 'apps/playground/**/*.spec.ts'],
  },
})
