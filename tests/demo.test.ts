import { expect, it } from 'vitest'
import { prepareDemo, type DemoItem } from '../docs/demo'
import { playground } from '../docs/playground'

const item = { id: 'sample', title: 'Sample' }
function manifest(): DemoItem {
  return {
    name: 'sample-demo',
    dependencies: ['@lucide/vue@^1.96.0', 'reka-ui@^2.12.0'],
    files: [
      { target: '~/src/cult-ui/items/sample.ts', content: 'export const Sample = {}' },
      {
        target: '~/src/cult-ui/examples/sample.vue',
        content: [
          '<script setup lang="ts">',
          "import { Sample } from '../items/sample'",
          "import { ArrowRight } from '@lucide/vue'",
          '</script>',
          '<template><Sample><ArrowRight /></Sample></template>',
        ].join('\n'),
      },
    ],
  }
}

it('keeps example dependencies separate from transitive component dependencies', () => {
  const demo = prepareDemo(item, manifest())
  expect(demo.examplePackages).toEqual(['@lucide/vue@^1.96.0'])
  expect(demo.code('package', 'vite')).toContain("import 'cult-ui-vue/styles/sample.css'")
  expect(demo.code('source', 'nuxt')).toContain("from '~~/src/cult-ui/items/sample'")
  const { files } = playground(demo, 'en')
  expect(files['src/cult-ui/examples/sample.vue']).toBeUndefined()
  expect(files['src/App.vue']).toContain("from './cult-ui/items/sample'")
  expect(files['package.json']).not.toContain('plugin-vue-jsx')
  expect(JSON.parse(files['package.json']).dependencies).toHaveProperty('reka-ui')
})

it.each([
  '~/src/cult-ui/../../outside.ts',
  '~/src/cult-ui/items/sample.ts',
  '/app.ts',
  '~/src/other.vue',
])(
  'rejects unsafe and duplicated registry targets before producing a ZIP or SDK payload: %s',
  (target) => {
    const data = manifest()
    data.files.push({ target, content: 'extra' })
    expect(() => prepareDemo(item, data)).toThrow('Unexpected registry file')
  },
)

it('rejects incomplete responses and registry entries for a different example', () => {
  const data = manifest()
  expect(() => prepareDemo(item, { ...data, name: 'other-demo' })).toThrow('Unexpected demo')
  expect(() => prepareDemo(item, { ...data, files: data.files.slice(0, 1) })).toThrow(
    'Missing demo entry',
  )
  data.dependencies.push('unexpected-package@1.0.0')
  expect(() => playground(prepareDemo(item, data), 'en')).toThrow('Unknown dependency')
})
