# Rolling Number · Cult UI Vue

每次加上或减去 257，观察各数位怎样滚动并回弹到目标值。

只需要组件时安装 rolling-number.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（rolling-number-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/rolling-number/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/rolling-number.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/rolling-number-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/rolling-number.json
```

`src/cult-ui/items/rolling-number.ts`

Vite · `src/App.vue`

```ts
import { RollingNumber } from './cult-ui/items/rolling-number'
```

```vue
<script setup lang="ts">
import { RollingNumber } from './cult-ui/items/rolling-number'
</script>

<template>
  <RollingNumber :value="1234" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { RollingNumber } from '~~/src/cult-ui/items/rolling-number'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/rolling-number`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { RollingNumber } from 'cult-ui-vue/rolling-number'
import 'cult-ui-vue/styles/rolling-number.css'
```

```vue
<script setup lang="ts">
import { RollingNumber } from 'cult-ui-vue/rolling-number'
import 'cult-ui-vue/styles/rolling-number.css'
</script>

<template>
  <RollingNumber :value="1234" />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/rolling-number-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./rolling-number-demo.json
```

`src/cult-ui/examples/rolling-number.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import RollingNumberDemo from './cult-ui/examples/rolling-number.vue'
</script>

<template>
  <RollingNumberDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import RollingNumberDemo from '~~/src/cult-ui/examples/rolling-number.vue'
</script>

<template>
  <RollingNumberDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `RollingNumber`
- `value: number`（必填）
- `mass?: number`
- `stiffness?: number`
- `damping?: number`
- `precision?: number`
- `format?: ((value: number) => string)`
- `locale?: string`
- `@animationStart () => void`
- `@animationComplete () => void`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { RollingNumber } from './cult-ui/items/rolling-number'
import { Plus, Minus } from '@lucide/vue'
import { ref } from 'vue'
const amount = ref(12480)
</script>
<template>
  <div class="cu-inline">
    <button class="cu-icon-btn" aria-label="Subtract" @click="amount -= 257">
      <Minus :size="17" /></button
    ><strong style="min-width: 7ch; text-align: center; font-size: 32px; letter-spacing: -0.04em"
      ><RollingNumber :value="amount" /></strong
    ><button class="cu-icon-btn" aria-label="Add" @click="amount += 257"><Plus :size="17" /></button>
  </div>
</template>
```

## 组件源码 · `rolling-number.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useReducedMotion } from '../shared/motion'
import { clamp } from '../shared/model'
const props = withDefaults(
  defineProps<{
    value: number
    mass?: number
    stiffness?: number
    damping?: number
    precision?: number
    format?: (value: number) => string
    locale?: string
  }>(),
  { mass: 0.8, stiffness: 75, damping: 15, precision: 0, locale: 'en-US' },
)
const emit = defineEmits<{ animationStart: []; animationComplete: [] }>()
const number = ref(props.value),
  reduce = useReducedMotion()
const precision = computed(() => clamp(Math.floor(props.precision), 0, 15))
const formatter = computed(
  () =>
    new Intl.NumberFormat(props.locale, {
      maximumFractionDigits: precision.value,
      minimumFractionDigits: precision.value,
    }),
)
function label(n: number) {
  return props.format ? props.format(Number(n.toFixed(precision.value))) : formatter.value.format(n)
}
let id = 0,
  velocity = 0
onMounted(() => {
  watch([() => props.value, reduce], ([target, instant]) => {
    cancelAnimationFrame(id)
    if (instant || !Number.isFinite(target) || !Number.isFinite(number.value)) {
      number.value = target
      velocity = 0
      emit('animationComplete')
      return
    }
    if (number.value === target) return
    let last = performance.now(),
      start = last
    emit('animationStart')
    const step = (t: number) => {
      // Integrate the damped spring in small steps, including on 60 Hz panels.
      let rest = clamp((t - last) / 1000, 0, 0.064)
      last = t
      while (rest > 0) {
        const dt = Math.min(0.004, rest)
        velocity +=
          ((clamp(props.stiffness, 1, 2000) * (target - number.value) -
            clamp(props.damping, 0, 120) * velocity) /
            Math.max(0.05, props.mass)) *
          dt
        number.value += velocity * dt
        rest -= dt
      }
      if (
        Math.abs(number.value - target) + Math.abs(velocity) < 0.1 * 10 ** -precision.value ||
        t - start > 5000
      ) {
        number.value = target
        velocity = 0
        emit('animationComplete')
        return
      }
      id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
  })
})
onBeforeUnmount(() => cancelAnimationFrame(id))
</script>
<template>
  <span class="cu-rolling" style="font-variant-numeric: tabular-nums"
    ><span class="cu-sr-only">{{ label(value) }}</span
    ><span aria-hidden="true">{{ label(number) }}</span></span
  >
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
