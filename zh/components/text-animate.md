# Text Animate · Cult UI Vue

选择文字入场效果，重播动画，比较每个字符出现时的节奏。

只需要组件时安装 text-animate.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（text-animate-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/text-animate/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/text-animate.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/text-animate-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-animate.json
```

`src/cult-ui/items/text-animate.ts`

Vite · `src/App.vue`

```ts
import { TextAnimate } from './cult-ui/items/text-animate'
```

```vue
<script setup lang="ts">
import { TextAnimate } from './cult-ui/items/text-animate'
</script>

<template>
  <TextAnimate text="Hello, Vue." type="whipInUp" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextAnimate } from '~~/src/cult-ui/items/text-animate'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/text-animate`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextAnimate } from 'cult-ui-vue/text-animate'
import 'cult-ui-vue/styles/text-animate.css'
```

```vue
<script setup lang="ts">
import { TextAnimate } from 'cult-ui-vue/text-animate'
import 'cult-ui-vue/styles/text-animate.css'
</script>

<template>
  <TextAnimate text="Hello, Vue." type="whipInUp" />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-animate-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./text-animate-demo.json
```

`src/cult-ui/examples/text-animate.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextAnimateDemo from './cult-ui/examples/text-animate.vue'
</script>

<template>
  <TextAnimateDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextAnimateDemo from '~~/src/cult-ui/examples/text-animate.vue'
</script>

<template>
  <TextAnimateDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextAnimate`
- `text: string`（必填）
- `type?: AnimationType`
- `delay?: number`
- `duration?: number`
- `as?: string`
- `className?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { TextAnimate } from './cult-ui/items/text-animate'
import { ref } from 'vue'
const effects = [
  'fadeIn',
  'fadeInUp',
  'popIn',
  'shiftInUp',
  'rollIn',
  'whipIn',
  'whipInUp',
  'calmInUp',
] as const
const mode = ref<(typeof effects)[number]>('whipInUp'),
  replay = ref(0)
</script>
<template>
  <div style="display: grid; gap: 24px; justify-items: center; text-align: center">
    <TextAnimate text="Hello, Vue." :type="mode" :key="replay" />
    <div class="cu-inline">
      <select aria-label="Animation" class="cu-action cu-subtle" v-model="mode">
        <option v-for="effect in effects" :key="effect">{{ effect }}</option></select
      ><button class="cu-action" @click="replay++">Replay</button>
    </div>
  </div>
</template>
```

## 组件源码 · `text-animate.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { splitGraphemes } from '../shared/text'
type AnimationType =
  'fadeIn' | 'fadeInUp' | 'popIn' | 'shiftInUp' | 'rollIn' | 'whipIn' | 'whipInUp' | 'calmInUp'
const p = withDefaults(
  defineProps<{
    text: string
    type?: AnimationType
    delay?: number
    duration?: number
    as?: string
    className?: string
  }>(),
  { as: 'h2', type: 'whipInUp', delay: 0 },
)
const timings = {
  fadeIn: [0.5, 0.05],
  fadeInUp: [0.5, 0.1],
  popIn: [0.45, 0.05],
  shiftInUp: [0.55, 0.01],
  rollIn: [0.65, 0.025],
  whipIn: [0.45, 0.025],
  whipInUp: [0.75, 0.01],
  calmInUp: [0.75, 0.01],
} as const
const tokens = computed(() => {
  const [time, stagger] = timings[p.type]
  let offset = 0,
    word = 0
  return p.text.split(/(\s+)/).map((token, index) => {
    if (index % 2) return { space: token }
    const start = ['whipIn', 'rollIn'].includes(p.type) ? word * 0.13 : offset * stagger
    const letters = splitGraphemes(token).map((letter, i) => ({
      letter,
      delay: p.delay + start + i * stagger + 's',
      duration: (p.duration ?? time) + 's',
    }))
    offset += letters.length
    word++
    return { letters }
  })
})
</script>
<template>
  <component
    :is="as"
    class="cu-text-animate"
    :class="className"
    :aria-label="text"
    :data-effect="type"
    :key="type + text"
    ><template v-for="(token, i) in tokens" :key="i"
      ><span v-if="token.space" aria-hidden="true">{{ token.space }}</span
      ><span v-else aria-hidden="true" class="cu-word"
        ><span
          v-for="(glyph, j) in token.letters"
          :key="j"
          :style="{ animationDelay: glyph.delay, animationDuration: glyph.duration }"
          >{{ glyph.letter }}</span
        ></span
      ></template
    ></component
  >
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
