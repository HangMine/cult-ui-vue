# Illustration Comment Bubble · Cult UI Vue

在评审气泡中放入作者名、设备图标与行内代码，展示协作评论的排版。

只需要组件时安装 illustration-comment-bubble.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（illustration-comment-bubble-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/illustration-comment-bubble/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble.json
```

`src/cult-ui/items/illustration-comment-bubble.ts`

Vite · `src/App.vue`

```ts
import { CommentBubble } from './cult-ui/items/illustration-comment-bubble'
```

```vue
<script setup lang="ts">
import { CommentBubble } from './cult-ui/items/illustration-comment-bubble'
</script>

<template>
  <CommentBubble user="Jane">Ready to ship?</CommentBubble>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CommentBubble } from '~~/src/cult-ui/items/illustration-comment-bubble'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/illustration-comment-bubble`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CommentBubble } from 'cult-ui-vue/illustration-comment-bubble'
import 'cult-ui-vue/styles/illustration-comment-bubble.css'
```

```vue
<script setup lang="ts">
import { CommentBubble } from 'cult-ui-vue/illustration-comment-bubble'
import 'cult-ui-vue/styles/illustration-comment-bubble.css'
</script>

<template>
  <CommentBubble user="Jane">Ready to ship?</CommentBubble>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./illustration-comment-bubble-demo.json
```

`src/cult-ui/examples/illustration-comment-bubble.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CommentBubbleDemo from './cult-ui/examples/illustration-comment-bubble.vue'
</script>

<template>
  <CommentBubbleDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CommentBubbleDemo from '~~/src/cult-ui/examples/illustration-comment-bubble.vue'
</script>

<template>
  <CommentBubbleDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CommentBubble`
- `user: string`（必填）
- `color?: string`
- `deviceIcons?: ("phone" | "compass" | "desktop" | "chrome")[]`
- `imageUrl?: string`
- `#avatar`
- `#default`
- `#cursor`

### `Code`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { CommentBubble, Code } from './cult-ui/items/illustration-comment-bubble'
import { Cursor } from './cult-ui/items/illustration-cursor'
</script>
<template>
  <div style="width: min(100%, 350px); padding: 0 12px 32px">
    <CommentBubble user="Jane" color="#9266db" :device-icons="['desktop', 'chrome', 'phone']">
      Can we ship this behind <Code>beta</Code> first and roll out to everyone next week?
      <template #cursor
        ><Cursor name="Jane" color="#8041d7" side="right" style="right: 15%; bottom: -22px"
      /></template>
    </CommentBubble>
  </div>
</template>
```

## 组件源码 · `illustration-comment-bubble.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { type Slot, type SlotsType, defineComponent, h, cloneVNode, type PropType } from 'vue'
import { icons } from '../shared/collab'
import CollabAvatar from './collab-avatar.vue'
import { part } from '../shared/primitive'
export const Code = part('Code', 'code', 'cu-comment-code')
export const CommentBubble = defineComponent({
  name: 'CommentBubble',
  slots: Object as SlotsType<{ avatar?: Slot; default?: Slot; cursor?: Slot }>,
  props: {
    user: { type: String, required: true },
    color: { type: String, default: '#3878ac' },
    deviceIcons: Array as PropType<Array<'phone' | 'compass' | 'desktop' | 'chrome'>>,
    imageUrl: String,
  },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'cu-comment', 'data-slot': 'collab-comment' }, [
        h('header', [
          slots.avatar?.() ??
            (p.imageUrl
              ? h('img', { src: p.imageUrl, alt: '', width: 24, height: 24 })
              : h(CollabAvatar, { name: p.user, color: p.color })),
          h('b', p.user),
          h(
            'div',
            p.deviceIcons?.map((v) => cloneVNode(icons[v], { key: v })),
          ),
        ]),
        h('div', { 'data-slot': 'collab-comment-content' }, slots.default?.()),
        slots.cursor?.(),
      ])
  },
})
export const CommentBubbleDemo = defineComponent({
  name: 'CommentBubbleDemo',
  setup() {
    return () =>
      h(
        CommentBubble,
        { user: 'Jane', color: '#7545bd', deviceIcons: ['desktop', 'chrome', 'phone'] },
        {
          default: () => [
            'Can we ship this behind ',
            h(Code, null, { default: () => 'beta' }),
            ' first and roll out to everyone next week?',
          ],
        },
      )
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
