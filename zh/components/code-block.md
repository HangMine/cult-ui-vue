# Code Block · Cult UI Vue

切换 Vue 与 TypeScript 文件标签，查看语法高亮并复制代码。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/code-block/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/code-block.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/code-block-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/code-block.json
```

`src/cult-ui/items/code-block.ts`

Vite · `src/App.vue`

```ts
import { CodeBlock } from './cult-ui/items/code-block'
```

Nuxt 4 · `app/app.vue`

```ts
import { CodeBlock } from '~~/src/cult-ui/items/code-block'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/code-block`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { CodeBlock } from 'cult-ui-vue/code-block'
import 'cult-ui-vue/styles/code-block.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `highlight.js@11.13.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/code-block-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./code-block-demo.json
```

`src/cult-ui/examples/code-block.vue`

源码需要 Vue JSX 支持。

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

## API

### `CodeBlock`
- `tabs?: CodeTab[]`
- `code?: string`
- `language?: string`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { CodeBlock } from 'cult-ui-vue'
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

## 组件源码 · `code-block.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
