import { describe, it, expect } from 'vitest'
import { createSSRApp, h, type Component } from 'vue'
import { renderToString } from '@vue/server-renderer'
import * as kit from '../src'
import catalog from '../catalog/library.json'
import upstream from '../catalog/upstream.json'
const examples = import.meta.glob<{ default: Component }>('../examples/*.vue')
const modules = import.meta.glob<Record<string, unknown>>('../src/items/*.ts')
describe('Public surface and SSR', () => {
  for (const row of catalog) {
    it(row.id, async () => {
      const api = await modules['../src/items/' + row.id + '.ts']()
      for (const name of [row.component, ...row.parts]) {
        const key = name.split('~').at(-1)!
        expect(api[key], key).toBeDefined()
        expect(api[key]).toBe(kit[key as keyof typeof kit])
      }
      const { default: demo } = await examples['../examples/' + row.id + '.vue']()
      const render = async () => {
        const app = createSSRApp({ render: () => h(demo) })
        const warnings: string[] = []
        app.config.warnHandler = (m) => warnings.push(m)
        const result = await renderToString(app)
        expect(warnings).toEqual([])
        return result
      }
      const html = await render()
      expect(html.length).toBeGreaterThan(9)
      expect(html).not.toContain('[object Object]')
      expect(html).not.toMatch(/(?:width|height|opacity|left|top|translate|scale)[=:(" ]+NaN/)
    })
  }
  for (const [old, current] of Object.entries({
    ...upstream.aliases,
    'expandable-card': 'expandable',
  })) {
    const row = catalog.find((item) => item.id === current)
    if (row)
      it('alias ' + old, async () => {
        const alias = await modules['../src/items/' + old + '.ts']()
        expect(alias[row.component]).toBe(kit[row.component as keyof typeof kit])
      })
  }
})
