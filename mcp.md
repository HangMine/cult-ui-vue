# Cult UI Vue · shadcn-vue MCP

Work at the root of a Vue 3 + TypeScript project. The shadcn-vue MCP server needs no additional Cult UI server or API key.

## 1. Connect the registry

Initialize shadcn-vue first. Merge the entry below into components.json and keep existing fields and registries.

[shadcn-vue](https://www.shadcn-vue.com/docs/installation)

```json
{
  "registries": {
    "@cult-ui-vue": "https://hangmine.github.io/cult-ui-vue/r/{name}.json"
  }
}
```

Start the MCP server in your project after saving. You can inspect the registry and files in your editor.

## 2. Configure one client

Choose your client. Merge the project settings, enable the server in a trusted project and restart your client.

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

If your native Windows client cannot launch npx, use these command and argument values. Keep the client’s existing file format and server name.

```toml
command = "cmd"
args = ["/d","/c","npx","-y","shadcn-vue@2.9.0","mcp"]
```

## 3. Check search and installation

> Use shadcn-vue MCP to inspect @cult-ui-vue/lightboard and its dependencies. Confirm the file targets, install it with npx shadcn-vue@2.9.0 add @cult-ui-vue/lightboard and keep my existing UI customizations. Show a minimal Vue example and run the project type check.

Use get_project_registries to check the project settings, then search_items_in_registries, view_items_in_registries and get_item_examples_from_registries to inspect the source. The CLI performs the installation.

shadcn-vue 2.9.0 can display [object Promise], undefined or a command starting with npm shadcn-vue. Use the pinned npx invocation below.

```sh
npx shadcn-vue@2.9.0 add @cult-ui-vue/lightboard
```

On Windows with Node 24.18.0, CLI view or search may report UV_HANDLE_CLOSING on exit. Inspect items with the MCP tools above or use Node 22.24.0, which passed the same checks.

Import from src/App.vue. The entry loads its own styles.

```vue
<script setup lang="ts">
import { LightBoard } from './cult-ui/items/lightboard'
</script>

<template>
  <LightBoard text="08:45" font="7segment" />
</template>
```

For the default Nuxt 4 layout, use this import in app/app.vue to reference the project root.

```ts
import { LightBoard } from '~~/src/cult-ui/items/lightboard'
```

Use lightboard-demo for a working example. A direct URL also works without the namespace.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/lightboard-demo.json
```

## Reuse host UI components

These optional blocks use Tailwind CSS v4 and an initialized shadcn-vue project. Decline overwrite prompts for your customized controls.
- `prompt-library-shadcn` · button, command, dialog, input, popover, textarea
- `ai-instructions-shadcn` · button, command, dialog, input, popover, textarea
- `color-picker-shadcn` · button
- `border-beam-button-shadcn` · button
- `copy-button-shadcn` · button

```sh
npx shadcn-vue@2.9.0 add @cult-ui-vue/prompt-library-shadcn
```

[MCP](https://www.shadcn-vue.com/docs/mcp) · [llms.txt](https://hangmine.github.io/cult-ui-vue/llms.txt)
