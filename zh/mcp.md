# Cult UI Vue · shadcn-vue MCP

在 Vue 3 + TypeScript 工程根目录操作。使用 shadcn-vue 的 MCP 服务，不需要额外的 Cult UI 服务或密钥。

## 1. 连接注册表

先按官方指引初始化 shadcn-vue，再把下方条目合并到 components.json，保留原有字段和注册表。

[shadcn-vue](https://www.shadcn-vue.com/docs/installation)

```json
{
  "registries": {
    "@cult-ui-vue": "https://hangmine.github.io/cult-ui-vue/r/{name}.json"
  }
}
```

保存后启动项目中的 MCP 服务。可以在编辑器里直接核对注册表和文件。

## 2. 配置一个客户端

只选择你的客户端。合并下列项目级配置，在信任的项目中启用服务器并重新启动客户端。

### Cursor · `.cursor/mcp.json`

```json
{
  "mcpServers": {
    "shadcn_vue": {
      "command": "npx",
      "args": [
        "-y",
        "shadcn-vue@2.9.0",
        "mcp"
      ]
    }
  }
}
```

### Claude Code · `.mcp.json`

```json
{
  "mcpServers": {
    "shadcn_vue": {
      "command": "npx",
      "args": [
        "-y",
        "shadcn-vue@2.9.0",
        "mcp"
      ]
    }
  }
}
```

### Codex · `.codex/config.toml`

```toml
[mcp_servers.shadcn_vue]
command = "npx"
args = ["-y","shadcn-vue@2.9.0","mcp"]
```

在原生 Windows 上，如果客户端无法直接启动 npx，改用下方命令和参数。保留现有的服务器名称及配置格式。

```toml
command = "cmd"
args = ["/d","/c","npx","-y","shadcn-vue@2.9.0","mcp"]
```

## 3. 验证搜索与安装

> 请用 shadcn-vue MCP 查看 @cult-ui-vue/lightboard 及依赖。核对写入路径后，用 npx shadcn-vue@2.9.0 add @cult-ui-vue/lightboard 安装，保留已有 UI 定制。给出一个最小 Vue 示例并运行项目类型检查。

用 get_project_registries 检查项目配置，用 search_items_in_registries、view_items_in_registries 和 get_item_examples_from_registries 查阅文件。MCP 提供信息，实际写入由 CLI 完成。

shadcn-vue 2.9.0 可能返回 [object Promise]、undefined 或 npm shadcn-vue 开头的提示。请直接使用下列经过验证的命令。

```sh
npx shadcn-vue@2.9.0 add @cult-ui-vue/lightboard
```

在 Windows 上使用 Node 24.18.0 时，如果 CLI 的 view 或 search 退出时报 UV_HANDLE_CLOSING，请用上面的 MCP 工具查看，或使用实测通过的 Node 22.24.0。

在 src/App.vue 中导入组件。入口自动载入样式。

```vue
<script setup lang="ts">
import { LightBoard } from './cult-ui/items/lightboard'
</script>

<template>
  <LightBoard text="12:34" font="7segment" />
</template>
```

默认的 Nuxt 4 项目从 app/app.vue 引用根目录下的源码。使用下面的导入语句。

```ts
import { LightBoard } from '~~/src/cult-ui/items/lightboard'
```

如需可运行示例，可把名称改成 lightboard-demo。如果命名空间未配置，可以直接使用 URL。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/lightboard-demo.json
```

## 复用宿主控件

以下可选条目需要 Tailwind CSS v4 和已初始化的 shadcn-vue。遇到覆盖确认时保留原有控件。
- `prompt-library-shadcn` · button, command, dialog, input, popover, textarea
- `ai-instructions-shadcn` · button, command, dialog, input, popover, textarea
- `color-picker-shadcn` · button
- `border-beam-button-shadcn` · button
- `copy-button-shadcn` · button

```sh
npx shadcn-vue@2.9.0 add @cult-ui-vue/prompt-library-shadcn
```

[MCP](https://www.shadcn-vue.com/docs/mcp) · [llms.txt](https://hangmine.github.io/cult-ui-vue/zh/llms.txt)
