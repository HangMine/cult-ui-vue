import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'
import { existsSync, readdirSync } from 'node:fs'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'
import { noticeKit } from './docs/usage.ts'

export default defineConfig({
  base: './',
  // Consumer fixtures include multiple standalone installations and build
  // outputs. They do not participate in the gallery's hot module updates.
  server: { watch: { ignored: ['**/artifacts/**', '**/site/**', '**/dist/**'] } },
  // Only the gallery is a dev entry. Local consumer fixtures have their own dependencies.
  optimizeDeps: { entries: ['index.html'] },
  resolve: {
    alias: [
      { find: /^cult-ui-vue$/, replacement: fileURLToPath(new URL('./src/index.ts', import.meta.url)) },
      { find: /^cult-ui-vue\//, replacement: fileURLToPath(new URL('./src/items/', import.meta.url)) },
    ],
  },
  // Vitest renders directly with @vue/server-renderer. Skip the Vite preload
  // registry there because its virtual /__vue-jsx-* ID has no Windows drive.
  plugins: [
    vue(),
    jsx(process.env.VITEST ? { defineComponentName: [] } : {}),
    {
      name: 'gallery-downloads',
      apply: 'serve',
      configureServer(server) {
        // Vite can return index.html for missing downloads. Advertise only
        // actual build outputs, including after building with the dev tab open.
        server.middlewares.use('/__gallery/downloads', (_req, res) => {
          const list = (dir: string) =>
            existsSync(dir)
              ? readdirSync(dir, { withFileTypes: true })
                  .filter((f) => f.isFile())
                  .map((f) => f.name)
              : []
          const files = [
            ...list('site').filter(
              (name) => ['credits.txt', 'llms.txt', noticeKit].includes(name) || name.endsWith('.tgz'),
            ),
            ...list('site/r')
              .filter((name) => name.endsWith('.json'))
              .map((name) => 'r/' + name),
          ]
          res.setHeader('Content-Type', 'application/json')
          res.setHeader('Cache-Control', 'no-store')
          res.end(JSON.stringify(files))
        })
      },
    },
  ],
  build: { outDir: 'site', target: 'es2022', chunkSizeWarningLimit: 700 },
  test: {
    include: ['tests/**/*.test.ts'],
    restoreMocks: true,
    testTimeout: 15000,
    reporters: ['default', 'json'],
    outputFile: { json: 'artifacts/vitest.json' },
  },
})
