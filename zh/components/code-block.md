# Code Block · Cult UI Vue

切换 Vue 与 TypeScript 文件标签，查看语法高亮并复制代码。

只需要组件时安装 code-block.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（code-block-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/code-block/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/code-block.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/code-block-demo.json)

## 安装与依赖

在 Vite 中安装这份源码时，请把 jsx() 加入 vite.config.ts 的 plugins，保留已有配置。

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/code-block`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CodeBlock`
- `tabs?: CodeTab[]`
- `code?: string`
- `language?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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
