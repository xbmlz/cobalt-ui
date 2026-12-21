import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@universe-ui/vue': fileURLToPath(new URL('./packages/vue/src/index.ts', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['packages/vue/src/**/*.test.ts', 'packages/pro/src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      include: ['packages/vue/src/**/*.{ts,vue}', 'packages/pro/src/**/*.{ts,vue}'],
      exclude: ['**/*.test.ts', '**/*.d.ts'],
    },
  },
})
