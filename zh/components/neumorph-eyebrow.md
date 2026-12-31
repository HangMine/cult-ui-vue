# Neumorph Eyebrow · Cult UI Vue

对比默认、主要和次要三种标签样式，查看柔和阴影形成的浮雕感。

只需要组件时安装 neumorph-eyebrow.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（neumorph-eyebrow-demo.json），一起安装示例和所需依赖。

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

```vue
<script setup lang="ts">
import { NeumorphEyebrow } from './cult-ui/items/neumorph-eyebrow'
</script>
<template>
  <div class="cu-inline" style="justify-content: center">
    <NeumorphEyebrow>Design</NeumorphEyebrow
    ><NeumorphEyebrow intent="primary">Templates</NeumorphEyebrow
    ><NeumorphEyebrow intent="secondary">Available</NeumorphEyebrow>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { NeumorphEyebrow } from '~~/src/cult-ui/items/neumorph-eyebrow'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/neumorph-eyebrow`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { NeumorphEyebrow } from 'cult-ui-vue/neumorph-eyebrow'
import 'cult-ui-vue/styles/neumorph-eyebrow.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/neumorph-eyebrow.css'
import { NeumorphEyebrow } from 'cult-ui-vue/neumorph-eyebrow'
</script>
<template>
  <div class="cu-inline" style="justify-content: center">
    <NeumorphEyebrow>Design</NeumorphEyebrow
    ><NeumorphEyebrow intent="primary">Templates</NeumorphEyebrow
    ><NeumorphEyebrow intent="secondary">Available</NeumorphEyebrow>
  </div>
</template>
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import NeumorphEyebrowDemo from './cult-ui/examples/neumorph-eyebrow.vue'
</script>

<template>
  <NeumorphEyebrowDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import NeumorphEyebrowDemo from '~~/src/cult-ui/examples/neumorph-eyebrow.vue'
</script>

<template>
  <NeumorphEyebrowDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `NeumorphEyebrow`
- `intent?: "default" | "secondary" | "primary"`
- `className?: string`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { NeumorphEyebrow } from './cult-ui/items/neumorph-eyebrow'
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
