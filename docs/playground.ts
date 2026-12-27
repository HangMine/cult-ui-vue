import type { Project } from '@stackblitz/sdk'
import metadata from '../package.json' with { type: 'json' }
import type { PreparedDemo } from './demo'
import { jsxConfig } from './usage.ts'

/** StackBlitz WebContainers run the Node template. Vite 7 avoids relying on
 * native Rolldown bindings. All app files are local to this single project. */
export function playground(demo: PreparedDemo, language: 'zh' | 'en'): Project {
  const { item, tsx } = demo
  const tools = metadata.devDependencies
  const dependencies: Record<string, string> = { vue: tools.vue }
  for (const spec of demo.dependencies) {
    const name = spec.slice(0, spec.lastIndexOf('@'))
    if (!Object.hasOwn(metadata.dependencies, name)) throw new Error('Unknown dependency ' + name)
    dependencies[name] = metadata.dependencies[name as keyof typeof metadata.dependencies]
  }
  const pkg = {
    name: 'cult-ui-vue-' + item.id,
    private: true,
    type: 'module',
    scripts: { dev: 'vite', build: 'vite build' },
    dependencies,
    devDependencies: {
      vite: '7.3.8',
      '@vitejs/plugin-vue': tools['@vitejs/plugin-vue'],
      ...(tsx ? { '@vitejs/plugin-vue-jsx': tools['@vitejs/plugin-vue-jsx'] } : {}),
      typescript: tools.typescript,
    },
  }
  const title = item.title + ' · Cult UI Vue'
  const props = item.id === 'lightboard' ? ", { language: '" + language + "' }" : ''
  return {
    title,
    template: 'node',
    files: {
      ...demo.files,
      'package.json': JSON.stringify(pkg, null, 2) + '\n',
      'vite.config.ts': tsx
        ? jsxConfig + '\n'
        : `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({ plugins: [vue()] })
`,
      'tsconfig.json':
        JSON.stringify(
          {
            compilerOptions: {
              target: 'ES2022',
              module: 'ESNext',
              moduleResolution: 'Bundler',
              strict: true,
              skipLibCheck: true,
              jsx: 'preserve',
              jsxImportSource: 'vue',
              types: ['vite/client'],
              noEmit: true,
            },
            include: ['src/**/*'],
          },
          null,
          2,
        ) + '\n',
      'index.html': `<!doctype html>
<html lang="${language}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</title>
    <style>
      body { margin: 0; font: 15px/1.5 system-ui, sans-serif; color: #171a19; background: #f7f9f8 }
      #app { box-sizing: border-box; display: grid; grid-template-columns: minmax(0, 1fr);
        justify-items: center; align-items: center; min-height: 100vh; padding: clamp(12px, 4vw, 48px) }
      #app > * { min-width: 0; max-width: 100% }
    </style>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
`,
      'src/main.ts': `import { createApp } from 'vue'
import App from './App.vue'

createApp(App${props}).mount('#app')
`,
      'src/App.vue': demo.code('source', 'vite'),
    },
  }
}
