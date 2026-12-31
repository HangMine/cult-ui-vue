# Apple Watch Ultra · Cult UI Vue

转动表盘上的指南针，查看方位、海拔和温度等示例数据。

只需要组件时安装 apple-watch-ultra.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（apple-watch-ultra-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/apple-watch-ultra/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/apple-watch-ultra.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/apple-watch-ultra-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-watch-ultra.json
```

`src/cult-ui/items/apple-watch-ultra.ts`

Vite · `src/App.vue`

```ts
import { AppleWatchUltra } from './cult-ui/items/apple-watch-ultra'
```

```vue
<script setup lang="ts">
import { AppleWatchUltra } from './cult-ui/items/apple-watch-ultra'
</script>
<template>
  <AppleWatchUltra />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AppleWatchUltra } from '~~/src/cult-ui/items/apple-watch-ultra'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/apple-watch-ultra`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AppleWatchUltra } from 'cult-ui-vue/apple-watch-ultra'
import 'cult-ui-vue/styles/apple-watch-ultra.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/apple-watch-ultra.css'
import { AppleWatchUltra } from 'cult-ui-vue/apple-watch-ultra'
</script>
<template>
  <AppleWatchUltra />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-watch-ultra-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./apple-watch-ultra-demo.json
```

`src/cult-ui/examples/apple-watch-ultra.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AppleWatchUltraDemo from './cult-ui/examples/apple-watch-ultra.vue'
</script>

<template>
  <AppleWatchUltraDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AppleWatchUltraDemo from '~~/src/cult-ui/examples/apple-watch-ultra.vue'
</script>

<template>
  <AppleWatchUltraDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AppleWatchUltra`
- `time?: string`
- `date?: string`
- `bandColor?: string`
- `@rotate (degrees: number) => void`
- `@action () => void`
- `@complication (name: string) => void`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { AppleWatchUltra } from './cult-ui/items/apple-watch-ultra'
</script>
<template>
  <AppleWatchUltra />
</template>
```

## 组件源码 · `apple-watch-ultra.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref, onBeforeUnmount, computed } from 'vue'
import { Compass, Mountain, Sun, Thermometer } from '@lucide/vue'
withDefaults(defineProps<{ time?: string; date?: string; bandColor?: string }>(), {
  time: '10:09',
  date: 'TUESDAY, APR 1',
  bandColor: '#446995',
})
const emit = defineEmits<{ complication: [name: string]; rotate: [degrees: number]; action: [] }>()
const topics = [
  { icon: Sun, label: 'UV Index', value: '3', detail: 'Moderate', unit: 'UV', color: '#ffbf33' },
  {
    icon: Thermometer,
    label: 'Temperature',
    value: '72',
    detail: 'Partly Cloudy',
    unit: '°',
    color: '#58bbff',
  },
  { icon: Compass, label: 'Heading', value: 'NW', detail: '315°', unit: '315°', color: '#ff8032' },
  { icon: Mountain, label: 'Altitude', value: '1,247', detail: 'ft', unit: 'ft', color: '#54d28a' },
]
const rotation = ref(0),
  flash = ref(false),
  active = ref(-1),
  current = computed(() => topics[active.value])
let clear: ReturnType<typeof setTimeout>, reset: ReturnType<typeof setTimeout>
function rotate() {
  rotation.value += 15
  emit('rotate', rotation.value)
}
function action() {
  flash.value = true
  emit('action')
  clearTimeout(reset)
  reset = setTimeout(() => (flash.value = false), 200)
}
function select(index: number) {
  const topic = topics[index]
  if (!topic) return
  clearTimeout(clear)
  active.value = index
  emit('complication', topic.label)
  clear = setTimeout(() => (active.value = -1), 2000)
}
onBeforeUnmount(() => {
  clearTimeout(clear)
  clearTimeout(reset)
})
</script>
<template>
  <div class="cu-watch" :style="{ '--band': bandColor }">
    <div class="cu-watch-band" aria-hidden="true" />
    <div class="cu-watch-body">
      <div class="cu-crown-guard">
        <button
          class="cu-crown"
          type="button"
          @click="rotate"
          aria-label="Rotate compass"
          title="Click to rotate compass"
        />
      </div>
      <button class="cu-watch-action" type="button" @click="action" aria-label="Action Button" />
      <div class="cu-watch-glass" :data-flash="flash">
        <div class="cu-watch-compass" aria-hidden="true" :style="{ '--turn': rotation + 'deg' }">
          <div class="cu-watch-rose">
            <span v-for="n in 36" :key="n" :style="{ '--tick': (n - 1) * 10 + 'deg' }">
              <b v-if="(n - 1) % 9 === 0">{{ ['N', 'E', 'S', 'W'][(n - 1) / 9] }}</b>
            </span>
          </div>
        </div>
        <div class="cu-watch-center" role="status">
          <Transition name="cu-watch-detail" mode="out-in">
            <div v-if="current" :key="active" :style="{ '--topic': current.color }">
              <small>{{ current.label }}</small><b style="color: var(--topic); font-size: 9.4cqi">{{
                current.value
              }}</b
              ><small>{{ current.detail }}</small>
            </div>
            <div v-else key="clock">
              <slot
                ><b>{{ time }}</b
                ><small>{{ date }}</small></slot
              >
            </div>
          </Transition>
        </div>
        <button
          v-for="(item, i) in topics"
          :key="item.label"
          type="button"
          class="cu-watch-topic"
          :data-index="i"
          :aria-pressed="active === i"
          :aria-label="item.label + ' ' + item.value + item.unit"
          :style="{ '--topic': item.color }"
          @click="select(i)"
        >
          <component :is="item.icon" :size="16" :stroke-width="2.1" />
          <span>{{ item.value }}{{ i === 1 ? item.unit : '' }}</span
          ><small v-if="i !== 1">{{ item.unit }}</small>
        </button>
      </div>
    </div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
