import { cli, namespace } from './usage.ts'

export const clients = [
  { name: 'Cursor', file: '.cursor/mcp.json' },
  { name: 'Claude Code', file: '.mcp.json' },
  { name: 'Codex', file: '.codex/config.toml' },
] as const
export type ClientName = (typeof clients)[number]['name']

export function mcpConfig(client: ClientName, windows = false) {
  const command = windows ? 'cmd' : 'npx'
  const args = [...(windows ? ['/d', '/c', 'npx'] : []), '-y', cli, 'mcp']
  if (client === 'Codex')
    return '[mcp_servers.shadcn_vue]\ncommand = "' + command + '"\nargs = ' + JSON.stringify(args)
  return JSON.stringify({ mcpServers: { shadcn_vue: { command, args } } }, null, 2)
}

export function agentPrompt(name: string, en: boolean) {
  const item = namespace + '/' + name
  return en
    ? 'Use shadcn-vue MCP to inspect ' +
        item +
        ' and its dependencies. Confirm the file targets, install it with npx ' +
        cli +
        ' add ' +
        item +
        ' and keep my existing UI customizations. Show a minimal Vue example and run the project type check.'
    : '请用 shadcn-vue MCP 查看 ' +
        item +
        ' 及依赖。核对写入路径后，用 npx ' +
        cli +
        ' add ' +
        item +
        ' 安装，保留已有 UI 定制。给出一个最小 Vue 示例并运行项目类型检查。'
}
