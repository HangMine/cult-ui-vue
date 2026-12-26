/** Talk to the real stdio server. Only request metadata, never execute text from a tool. */
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { namespace } from '../../docs/usage.ts'

export async function checkMcp({ cwd, env, cli }) {
  const require = createRequire(resolve(cwd, 'package.json'))
  const { Client } = require('@modelcontextprotocol/sdk/client/index.js')
  const { StdioClientTransport } = require('@modelcontextprotocol/sdk/client/stdio.js')
  const client = new Client({ name: 'cult-ui-vue-test', version: '1.0' })
  const registries = [namespace]
  const query = 'lightboard'
  const items = [namespace + '/' + query]
  const results = []
  const call = async (name, args) => {
    const result = await client.callTool({ name, arguments: args }, undefined, { timeout: 60000 })
    const text = result.content.map((s) => s.text).join('\n')
    assert(!result.isError, text)
    results.push(name)
    return text
  }
  try {
    await client.connect(
      new StdioClientTransport({
        command: process.execPath,
        args: [cli, 'mcp'],
        cwd,
        env,
        stderr: 'inherit',
      }),
    )
    const project = await call('get_project_registries', {})
    assert(project.includes(namespace))
    const list = await call('list_items_in_registries', { registries, limit: 6 })
    assert(list.includes('prompt-composer'))
    const search = await call('search_items_in_registries', { registries, query })
    assert(search.includes('lightboard-demo'))
    const details = await call('view_items_in_registries', { items })
    assert.match(details, /lightboard[\s\S]+files/i)
    const example = await call('get_item_examples_from_registries', { registries, query })
    assert(example.includes('lightboard-demo') && example.includes('<script setup lang="ts">'))
    const command = await call('get_add_command_for_items', { items })
    // 2.9.0 may return "npm shadcn-vue" or print "[object Promise]" in
    // search results. Check the requested item and use a pinned CLI in the caller.
    assert(command.includes('shadcn-vue add ' + items[0]))
    const blocks = await call('search_items_in_registries', {
      registries,
      query: 'prompt-library-shadcn',
    })
    assert(blocks.includes('prompt-library-shadcn') && blocks.includes('registry:block'))
    return {
      tools: [...new Set(results)],
      example: items[0],
      command,
      malformedHint: search.includes('[object Promise]'),
    }
  } finally {
    await client.close()
  }
}
