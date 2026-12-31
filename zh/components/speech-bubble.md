# Speech Bubble · Cult UI Vue

通过默认插槽放入一段短文本，查看内容与气泡的排版。

只需要组件时安装 speech-bubble.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（speech-bubble-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/speech-bubble/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/speech-bubble.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/speech-bubble-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/speech-bubble.json
```

`src/cult-ui/items/speech-bubble.ts`

Vite · `src/App.vue`

```ts
import { SpeechBubble } from './cult-ui/items/speech-bubble'
```

```vue
<script setup lang="ts">
import { SpeechBubble } from './cult-ui/items/speech-bubble'
</script>
<template>
  <SpeechBubble>Made with Vue</SpeechBubble>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SpeechBubble } from '~~/src/cult-ui/items/speech-bubble'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/speech-bubble`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SpeechBubble } from 'cult-ui-vue/speech-bubble'
import 'cult-ui-vue/styles/speech-bubble.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/speech-bubble.css'
import { SpeechBubble } from 'cult-ui-vue/speech-bubble'
</script>
<template>
  <SpeechBubble>Made with Vue</SpeechBubble>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/speech-bubble-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./speech-bubble-demo.json
```

`src/cult-ui/examples/speech-bubble.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SpeechBubbleDemo from './cult-ui/examples/speech-bubble.vue'
</script>

<template>
  <SpeechBubbleDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SpeechBubbleDemo from '~~/src/cult-ui/examples/speech-bubble.vue'
</script>

<template>
  <SpeechBubbleDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SpeechBubble`
- `showCursor?: boolean`

### `SpeechBubbleRoot`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `SpeechBubbleBody`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `SpeechBubbleText`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `SpeechBubbleCursor`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { SpeechBubble } from './cult-ui/items/speech-bubble'
</script>
<template>
  <SpeechBubble>Made with Vue</SpeechBubble>
</template>
```

## 组件源码 · `speech-bubble.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { h, defineComponent } from 'vue'
import { part } from '../shared/primitive'
export const SpeechBubbleRoot = part('SpeechBubbleRoot', 'div', 'cu-speech-root')
export const SpeechBubbleBody = part('SpeechBubbleBody', 'div', 'cu-speech-body')
export const SpeechBubbleText = part('SpeechBubbleText', 'h1', 'cu-speech-text')
export const SpeechBubbleCursor = part('SpeechBubbleCursor', 'span', 'cu-speech-cursor', {
  'aria-hidden': true,
})
export const SpeechBubbleTail = defineComponent({
  name: 'SpeechBubbleTail',
  setup: () => () =>
    h(
      'svg',
      { class: 'cu-speech-tail', 'aria-hidden': true, viewBox: '0 0 53 45', width: 53, height: 45 },
      [
        h('path', {
          fill: 'currentColor',
          d: 'M44 0H0V0C0 24.8528 20.1472 45 45 45H53V45C47.1396 36.535 44 26.4842 44 16.1886V0Z',
        }),
      ],
    ),
})
export const SpeechBubble = defineComponent({
  name: 'SpeechBubble',
  props: { showCursor: { type: Boolean, default: true } },
  setup(p, { slots }) {
    return () =>
      h(SpeechBubbleRoot, null, {
        default: () =>
          h(SpeechBubbleBody, null, {
            default: () => [
              h(SpeechBubbleTail),
              h(SpeechBubbleText, null, slots),
              p.showCursor ? h(SpeechBubbleCursor) : null,
            ],
          }),
      })
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
