# Speech Bubble · Cult UI Vue

通过默认插槽放入一段短文本，查看内容与气泡的排版。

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

Nuxt 4 · `app/app.vue`

```ts
import { SpeechBubble } from '~~/src/cult-ui/items/speech-bubble'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/speech-bubble`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { SpeechBubble } from 'cult-ui-vue/speech-bubble'
import 'cult-ui-vue/styles/speech-bubble.css'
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

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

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

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { SpeechBubble } from 'cult-ui-vue'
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
