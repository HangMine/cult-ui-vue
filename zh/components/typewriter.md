# Typewriter · Cult UI Vue

固定句子开头，让结尾的三段短语轮流打出和替换。

只需要组件时安装 typewriter.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（typewriter-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/typewriter/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/typewriter.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/typewriter-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/typewriter.json
```

`src/cult-ui/items/typewriter.ts`

Vite · `src/App.vue`

```ts
import { Typewriter } from './cult-ui/items/typewriter'
```

```vue
<script setup lang="ts">
import { Typewriter } from './cult-ui/items/typewriter'
</script>
<template>
  <Typewriter
    base-text="Make it "
    :texts="['delightful.', 'accessible.', 'yours.']"
    style="font-size: clamp(22px, 4vw, 38px); letter-spacing: -0.04em; font-weight: 580"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Typewriter } from '~~/src/cult-ui/items/typewriter'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/typewriter`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Typewriter } from 'cult-ui-vue/typewriter'
import 'cult-ui-vue/styles/typewriter.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/typewriter.css'
import { Typewriter } from 'cult-ui-vue/typewriter'
</script>
<template>
  <Typewriter
    base-text="Make it "
    :texts="['delightful.', 'accessible.', 'yours.']"
    style="font-size: clamp(22px, 4vw, 38px); letter-spacing: -0.04em; font-weight: 580"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/typewriter-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./typewriter-demo.json
```

`src/cult-ui/examples/typewriter.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TypewriterDemo from './cult-ui/examples/typewriter.vue'
</script>

<template>
  <TypewriterDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TypewriterDemo from '~~/src/cult-ui/examples/typewriter.vue'
</script>

<template>
  <TypewriterDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Typewriter`
- `delay?: number`
- `texts?: string[]`
- `baseText?: string`
- `duration?: number`
- `hold?: number`
- `loop?: boolean`
- `@change (index: number) => void`
- `@complete () => void`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { Typewriter } from './cult-ui/items/typewriter'
</script>
<template>
  <Typewriter
    base-text="Make it "
    :texts="['delightful.', 'accessible.', 'yours.']"
    style="font-size: clamp(22px, 4vw, 38px); letter-spacing: -0.04em; font-weight: 580"
  />
</template>
```

## 组件源码 · `typewriter.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref, computed, useTemplateRef, watch } from 'vue'
import { useFrame, useReducedMotion } from '../shared/motion'
import { splitGraphemes } from '../shared/text'
const p = withDefaults(
  defineProps<{
    delay?: number
    texts?: string[]
    baseText?: string
    duration?: number
    hold?: number
    loop?: boolean
  }>(),
  { delay: 0, texts: () => [], baseText: '', duration: 1, hold: 1, loop: true },
)
const emit = defineEmits<{ change: [index: number]; complete: [] }>()
const base = computed(() => splitGraphemes(p.baseText)),
  phrases = computed(() => p.texts.map(splitGraphemes))
const root = useTemplateRef('root'),
  reduced = useReducedMotion(),
  finished = ref(false),
  index = ref(0)
const content = ref('')
let elapsed = 0
watch([base, phrases, () => p.delay], () => {
  finished.value = false
  elapsed = 0
  index.value = 0
  content.value = ''
})
function complete() {
  if (!finished.value) {
    finished.value = true
    emit('complete')
  }
}
function draw(_t: number, delta: number) {
  if (finished.value || reduced.value) return
  elapsed += delta / 1000
  const t = elapsed - p.delay,
    duration = Math.max(0.04, p.duration)
  if (t < 0) return
  const pre = base.value.length ? duration : 0
  if (t < pre) {
    content.value = base.value.slice(0, Math.round((base.value.length * t) / duration)).join('')
    return
  }
  if (!phrases.value.length) {
    content.value = p.baseText
    complete()
    return
  }
  const span = duration * 2 + Math.max(0, p.hold),
    round = Math.floor((t - pre) / span),
    time = (t - pre) % span
  const next = round % phrases.value.length
  if (next !== index.value) {
    index.value = next
    emit('change', next)
  }
  const done = !p.loop && round >= phrases.value.length - 1 && time >= duration
  const chars = phrases.value[next] ?? []
  const ratio = done ? 1 : Math.min(1, time / duration, (span - time) / duration)
  content.value = p.baseText + chars.slice(0, Math.round(chars.length * ratio)).join('')
  if (done) complete()
}
useFrame(root, draw, () => !finished.value)
</script>
<template>
  <span ref="root" class="cu-typewriter"
    ><span class="cu-sr-only">{{ baseText }}{{ p.texts[index] }}</span
    ><span aria-hidden="true">{{ reduced ? baseText + (p.texts[0] || '') : content }}</span
    ><i class="cu-cursor" aria-hidden="true"
  /></span>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
