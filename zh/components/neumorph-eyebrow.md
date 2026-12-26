# Neumorph Eyebrow · Cult UI Vue

对比默认、主要和次要三种标签样式，查看柔和阴影形成的浮雕感。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/neumorph-eyebrow/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow.json
```

`src/cult-ui/items/neumorph-eyebrow.ts`

Vite · `src/App.vue`

```ts
import { NeumorphEyebrow } from './cult-ui/items/neumorph-eyebrow'
```

Nuxt 4 · `app/app.vue`

```ts
import { NeumorphEyebrow } from '~~/src/cult-ui/items/neumorph-eyebrow'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/neumorph-eyebrow`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { NeumorphEyebrow } from 'cult-ui-vue/neumorph-eyebrow'
import 'cult-ui-vue/styles/neumorph-eyebrow.css'
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-eyebrow-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./neumorph-eyebrow-demo.json
```

`src/cult-ui/examples/neumorph-eyebrow.vue`

## API

### `NeumorphEyebrow`
- `intent?: "default" | "secondary" | "primary"`
- `className?: string`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { NeumorphEyebrow } from 'cult-ui-vue'
</script>
<template>
  <div class="cu-inline" style="justify-content: center">
    <NeumorphEyebrow>Design</NeumorphEyebrow
    ><NeumorphEyebrow intent="primary">Templates</NeumorphEyebrow
    ><NeumorphEyebrow intent="secondary">Available</NeumorphEyebrow>
  </div>
</template>
```

## 组件源码 · `neumorph-eyebrow.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
withDefaults(defineProps<{ intent?: 'default' | 'primary' | 'secondary'; className?: string }>(), {
  intent: 'default',
})
</script>
<template>
  <div class="cu-eyebrow" :data-intent="intent" :class="className"><slot /></div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
