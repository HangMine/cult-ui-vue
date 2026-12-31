# Code Block · Cult UI Vue

Switch between Vue and TypeScript file tabs with syntax highlighting and a copy control.

Install code-block.json to use the component in your own layout. Choose Include demo (code-block-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/code-block/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/code-block.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/code-block-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/code-block.json
```

`src/cult-ui/items/code-block.ts`

Vite · `src/App.vue`

```ts
import { CodeBlock } from './cult-ui/items/code-block'
```

```vue
<script setup lang="ts">
import { CodeBlock } from './cult-ui/items/code-block'
const tabs = [
  {
    label: 'App.vue',
    language: 'vue',
    code: '<template>\n  <HaloButton>Save</HaloButton>\n</template>',
  },
  {
    label: 'main.ts',
    language: 'typescript',
    code: "import { createApp } from 'vue'\nimport App from './App.vue'\nimport 'cult-ui-vue/style.css'\n\ncreateApp(App).mount('#app')",
  },
  { label: 'styles.css', language: 'css', code: '.studio {\n  color: #16b981;\n  display: grid;\n}' },
]
</script>
<template>
  <CodeBlock :tabs="tabs" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CodeBlock } from '~~/src/cult-ui/items/code-block'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/code-block`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CodeBlock } from 'cult-ui-vue/code-block'
import 'cult-ui-vue/styles/code-block.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/code-block.css'
import { CodeBlock } from 'cult-ui-vue/code-block'
const tabs = [
  {
    label: 'App.vue',
    language: 'vue',
    code: '<template>\n  <HaloButton>Save</HaloButton>\n</template>',
  },
  {
    label: 'main.ts',
    language: 'typescript',
    code: "import { createApp } from 'vue'\nimport App from './App.vue'\nimport 'cult-ui-vue/style.css'\n\ncreateApp(App).mount('#app')",
  },
  { label: 'styles.css', language: 'css', code: '.studio {\n  color: #16b981;\n  display: grid;\n}' },
]
</script>
<template>
  <CodeBlock :tabs="tabs" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `highlight.js@11.13.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/code-block-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./code-block-demo.json
```

`src/cult-ui/examples/code-block.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CodeBlockDemo from './cult-ui/examples/code-block.vue'
</script>

<template>
  <CodeBlockDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CodeBlockDemo from '~~/src/cult-ui/examples/code-block.vue'
</script>

<template>
  <CodeBlockDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CodeBlock`
- `tabs?: CodeTab[]`
- `code?: string`
- `language?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CodeBlock } from './cult-ui/items/code-block'
const tabs = [
  {
    label: 'App.vue',
    language: 'vue',
    code: '<template>\n  <HaloButton>Save</HaloButton>\n</template>',
  },
  {
    label: 'main.ts',
    language: 'typescript',
    code: "import { createApp } from 'vue'\nimport App from './App.vue'\nimport 'cult-ui-vue/style.css'\n\ncreateApp(App).mount('#app')",
  },
  { label: 'styles.css', language: 'css', code: '.studio {\n  color: #16b981;\n  display: grid;\n}' },
]
</script>
<template>
  <CodeBlock :tabs="tabs" />
</template>
```

## Component source · `code-block.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed, ref, useId, watch, nextTick, useTemplateRef } from 'vue'
import { TabsRoot, TabsList, TabsTrigger, TabsIndicator, TabsContent } from 'reka-ui'
import CopyButton from './copy-button.vue'
import { FileIcons } from './file-icons'
import { highlightCode } from '../shared/highlight'
export interface CodeTab {
  label: string
  code: string
  language?: string
}
const p = withDefaults(defineProps<{ tabs?: CodeTab[]; code?: string; language?: string }>(), {
  language: 'bash',
  code: '',
})
const active = ref('0')
const tabs = computed(() =>
  p.tabs?.length ? p.tabs : [{ label: p.language, code: p.code, language: p.language }],
)
const currentCode = computed(
  () => tabs.value[Number(active.value)]?.code ?? tabs.value[0]?.code ?? p.code,
)
const pre = useTemplateRef<HTMLElement[]>('pre')
watch(tabs, (list) => {
  if (!list[Number(active.value)]) active.value = '0'
})
watch(active, async () => {
  await nextTick()
  pre.value?.forEach((el) => el.scrollTo?.(0, 0))
})
</script>
<template>
  <TabsRoot class="cu-code" v-model="active">
    <header>
      <TabsList aria-label="Files" class="cu-code-list">
        <TabsTrigger v-for="(file, i) of tabs" :key="i" class="cu-code-tab" :value="String(i)"
          ><FileIcons :language="file.language || file.label" width="15" height="15" />{{
            file.label
          }}</TabsTrigger
        >
        <TabsIndicator class="cu-code-line" /> </TabsList
      ><CopyButton :value="currentCode" tooltip="Copy code" />
    </header>
    <TabsContent v-for="(file, i) of tabs" :key="i" :value="String(i)" class="cu-code-pane">
      <pre ref="pre"><code v-html="highlightCode(file.code,file.language??language)"/></pre>
    </TabsContent>
  </TabsRoot>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
