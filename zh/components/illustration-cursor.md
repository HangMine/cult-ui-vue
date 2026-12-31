# Illustration Cursor · Cult UI Vue

把多个带姓名的光标放在同一画面中，演示多人编辑界面的效果。

只需要组件时安装 illustration-cursor.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（illustration-cursor-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/illustration-cursor/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-cursor.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-cursor-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-cursor.json
```

`src/cult-ui/items/illustration-cursor.ts`

Vite · `src/App.vue`

```ts
import { Cursor } from './cult-ui/items/illustration-cursor'
```

```vue
<script setup lang="ts">
import { CursorDemo } from './cult-ui/items/illustration-cursor'
</script>
<template>
  <CursorDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Cursor } from '~~/src/cult-ui/items/illustration-cursor'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/illustration-cursor`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Cursor } from 'cult-ui-vue/illustration-cursor'
import 'cult-ui-vue/styles/illustration-cursor.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/illustration-cursor.css'
import { CursorDemo } from 'cult-ui-vue/illustration-cursor'
</script>
<template>
  <CursorDemo />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-cursor-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./illustration-cursor-demo.json
```

`src/cult-ui/examples/illustration-cursor.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CursorDemo from './cult-ui/examples/illustration-cursor.vue'
</script>

<template>
  <CursorDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CursorDemo from '~~/src/cult-ui/examples/illustration-cursor.vue'
</script>

<template>
  <CursorDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Cursor`
- `color: string`（必填）
- `name: string`（必填）
- `side?: CursorSide`
- `delay?: boolean`

### `CursorSvg`
- `flip?: boolean`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { CursorDemo } from './cult-ui/items/illustration-cursor'
</script>
<template>
  <CursorDemo />
</template>
```

## 组件源码 · `illustration-cursor.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { defineComponent, h, ref, type PropType } from 'vue'
import { CursorSvg, makeCursors, type CursorSide } from '../shared/cursor'
import { useFrame } from '../shared/motion'
export { CursorSvg }
export const Cursor = defineComponent({
  name: 'Cursor',
  props: {
    name: { type: String, required: true },
    color: { type: String, required: true },
    side: { type: String as PropType<CursorSide>, default: 'right' },
    delay: Boolean,
  },
  setup(p) {
    const float = ref<HTMLElement | null>(null)
    const phase = [...p.name].reduce((sum, v) => sum + v.charCodeAt(0), 0)
    useFrame(float, (ms) => {
      if (!float.value) return
      const t = ms / 1000
      const dx = Math.sin(t * 0.77 + phase) * 6 + Math.sin(t * 1.31 + phase * 0.5) * 1.6
      const dy = Math.sin(t * 0.91 + phase * 0.8) * 4 + Math.cos(t * 1.08 + phase * 0.7)
      float.value.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'
    })
    return () =>
      h(
        'span',
        {
          class: 'cu-illus-cursor',
          'data-slot': 'collab-cursor',
          'data-side': p.side,
          style: { color: p.color, animationDelay: p.delay ? '.8s' : '0s' },
        },
        [
          h('span', { ref: float }, [
            h(CursorSvg, { flip: p.side === 'right' }),
            h('b', { style: { backgroundColor: p.color } }, p.name),
          ]),
        ],
      )
  },
})
export const CursorDemo = defineComponent({
  name: 'CursorDemo',
  setup() {
    const cursors = makeCursors()
    return () =>
      h(
        'div',
        { class: 'cu-cursor-demo' },
        cursors.map((v) => h(Cursor, { ...v, key: v.name })),
      )
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
