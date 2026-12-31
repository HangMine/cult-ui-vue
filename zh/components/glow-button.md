# Glowing Button · Cult UI Vue

移动指针控制光晕位置，点击按钮在暖橙和薄荷绿之间切换。

只需要组件时安装 glow-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（glow-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/glow-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/glow-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/glow-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/glow-button.json
```

`src/cult-ui/items/glow-button.ts`

Vite · `src/App.vue`

```ts
import { EnhancedGlowingButton } from './cult-ui/items/glow-button'
```

```vue
<script setup lang="ts">
import { EnhancedGlowingButton } from './cult-ui/items/glow-button'
import { ref } from 'vue'
const color = ref('#ffaa81')
</script>
<template>
  <EnhancedGlowingButton
    text="Explore collection"
    :glow-color="color"
    background-color="#171719"
    text-color="white"
    @click="color = color === '#ffaa81' ? '#56f9cc' : '#ffaa81'"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { EnhancedGlowingButton } from '~~/src/cult-ui/items/glow-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/glow-button`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { EnhancedGlowingButton } from 'cult-ui-vue/glow-button'
import 'cult-ui-vue/styles/glow-button.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/glow-button.css'
import { EnhancedGlowingButton } from 'cult-ui-vue/glow-button'
import { ref } from 'vue'
const color = ref('#ffaa81')
</script>
<template>
  <EnhancedGlowingButton
    text="Explore collection"
    :glow-color="color"
    background-color="#171719"
    text-color="white"
    @click="color = color === '#ffaa81' ? '#56f9cc' : '#ffaa81'"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/glow-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./glow-button-demo.json
```

`src/cult-ui/examples/glow-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import EnhancedGlowingButtonDemo from './cult-ui/examples/glow-button.vue'
</script>

<template>
  <EnhancedGlowingButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import EnhancedGlowingButtonDemo from '~~/src/cult-ui/examples/glow-button.vue'
</script>

<template>
  <EnhancedGlowingButtonDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `EnhancedGlowingButton`
- `href?: string`
- `text?: string`
- `glowColor?: string`
- `textColor?: string`
- `backgroundColor?: string`
- `@click (event: MouseEvent) => void`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { EnhancedGlowingButton } from './cult-ui/items/glow-button'
import { ref } from 'vue'
const color = ref('#ffaa81')
</script>
<template>
  <EnhancedGlowingButton
    text="Explore collection"
    :glow-color="color"
    background-color="#171719"
    text-color="white"
    @click="color = color === '#ffaa81' ? '#56f9cc' : '#ffaa81'"
  />
</template>
```

## 组件源码 · `glow-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref } from 'vue'
withDefaults(
  defineProps<{
    href?: string
    text?: string
    glowColor?: string
    textColor?: string
    backgroundColor?: string
  }>(),
  { glowColor: '#ffaa81', textColor: 'black', backgroundColor: '#d1d1d1' },
)
const x = ref(50),
  y = ref(100)
function move(e: PointerEvent) {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  x.value = ((e.clientX - r.left) * 100) / r.width
  y.value = ((e.clientY - r.top) * 100) / r.height
}
const emit = defineEmits<{ click: [event: MouseEvent] }>()
function resetLight() {
  x.value = 50
  y.value = 100
}
</script>
<template>
  <component
    @click="emit('click', $event)"
    :is="href ? 'a' : 'button'"
    :type="href ? undefined : 'button'"
    :href="href"
    class="cu-press cu-glow-btn"
    :style="{
      '--glow': glowColor,
      '--surface-color': backgroundColor,
      color: textColor,
      '--x': x + '%',
      '--y': y + '%',
    }"
    @pointermove="move"
    @pointerleave="resetLight"
  >
    <slot>{{ text }}</slot>
  </component>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
