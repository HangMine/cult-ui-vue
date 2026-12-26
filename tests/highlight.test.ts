import { expect, it } from 'vitest'
import { highlightCode } from '../docs/highlight'

it('highlights Vue template, typed script and scoped style together', () => {
  const html = highlightCode(
    '<script setup lang="ts">const count: number = 3</script>\n' +
      '<template><button>{{ count }}</button></template>\n' +
      '<style scoped>.counter { color: red; }</style>',
    'counter.vue',
  )
  expect(html).toContain('class="hljs-keyword">const')
  expect(html).toContain('class="hljs-built_in">number')
  expect(html).toContain('class="hljs-name">button')
  expect(html).toContain('class="hljs-selector-class">.counter')
  expect(html).toContain('class="hljs-attribute">color')
})

it.each(['ts', 'tsx'])('escapes HTML in displayed .%s files', (ext) => {
  const html = highlightCode('export const sample = "<img src=x>"', 'sample.' + ext)
  expect(html).toContain('class="hljs-keyword">export')
  expect(html).toContain('&lt;img src=x&gt;')
  expect(html).not.toContain('<img')
})
