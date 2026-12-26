import { readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'
import pkg from './package.json' with { type: 'json' }

const entries: Record<string, string> = { index: 'src/index.ts' }
for (const item of readdirSync('src/items').filter((f) => f.endsWith('.ts'))) {
  entries['items/' + item.slice(0, -3)] = 'src/items/' + item
}
const external = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies })

export default defineConfig({
  publicDir: false,
  plugins: [vue(), jsx()],
  build: {
    target: 'es2022',
    lib: { entry: entries, formats: ['es'], cssFileName: 'style', fileName: (_, name) => name + '.js' },
    cssCodeSplit: false,
    rolldownOptions: {
      external: (id) => external.some((key) => id === key || id.startsWith(key + '/')),
      output: { chunkFileNames: 'shared/[name]-[hash].js' },
    },
  },
})
