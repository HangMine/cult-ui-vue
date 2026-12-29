import { expect, test } from 'vitest'
import { pageSchema } from '../docs/seo'

const root = 'https://example.org/library/'

test('structured metadata keeps catalog text inside its script and uses localized URLs', () => {
  const title = 'A </script><b> & "B"'
  const copy = { title, description: 'Vue <Demo />' }
  const raw = pageSchema(root, { id: 'demo', title }, false, copy)
  expect(raw).not.toContain('<')
  const graph = JSON.parse(raw)
  expect(graph.name).toBe(title)
  expect(graph.description).toBe(copy.description)
  expect(graph.breadcrumb.itemListElement).toEqual([
    { '@type': 'ListItem', position: 1, name: 'Cult UI Vue', item: root + 'zh/' },
    { '@type': 'ListItem', position: 2, name: title, item: root + 'zh/components/demo/' },
  ])
  const home = JSON.parse(pageSchema(root, undefined, true, copy))
  expect(home).not.toHaveProperty('breadcrumb')
  expect(home.url).toBe(root)
})
