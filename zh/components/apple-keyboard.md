# Apple Keyboard · Cult UI Vue

点按屏幕键盘，在下方查看组件传出的键值。

只需要组件时安装 apple-keyboard.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（apple-keyboard-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/apple-keyboard/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/apple-keyboard.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/apple-keyboard-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-keyboard.json
```

`src/cult-ui/items/apple-keyboard.ts`

Vite · `src/App.vue`

```ts
import { AppleKeyboard } from './cult-ui/items/apple-keyboard'
```

```vue
<script setup lang="ts">
import { AppleKeyboard } from './cult-ui/items/apple-keyboard'
import { ref } from 'vue'
const last = ref('')
</script>
<template>
  <div style="width: min(100%, 780px); display: grid; gap: 20px; justify-items: center">
    <AppleKeyboard @press="last = $event" /><output style="font: 500 13px var(--cu-mono)">{{
      last || 'Press a key'
    }}</output>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { AppleKeyboard } from '~~/src/cult-ui/items/apple-keyboard'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/apple-keyboard`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { AppleKeyboard } from 'cult-ui-vue/apple-keyboard'
import 'cult-ui-vue/styles/apple-keyboard.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/apple-keyboard.css'
import { AppleKeyboard } from 'cult-ui-vue/apple-keyboard'
import { ref } from 'vue'
const last = ref('')
</script>
<template>
  <div style="width: min(100%, 780px); display: grid; gap: 20px; justify-items: center">
    <AppleKeyboard @press="last = $event" /><output style="font: 500 13px var(--cu-mono)">{{
      last || 'Press a key'
    }}</output>
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-keyboard-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./apple-keyboard-demo.json
```

`src/cult-ui/examples/apple-keyboard.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import AppleKeyboardDemo from './cult-ui/examples/apple-keyboard.vue'
</script>

<template>
  <AppleKeyboardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import AppleKeyboardDemo from '~~/src/cult-ui/examples/apple-keyboard.vue'
</script>

<template>
  <AppleKeyboardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AppleKeyboard`
- `disabled?: boolean`
- `@press (key: string) => void`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { AppleKeyboard } from './cult-ui/items/apple-keyboard'
import { ref } from 'vue'
const last = ref('')
</script>
<template>
  <div style="width: min(100%, 780px); display: grid; gap: 20px; justify-items: center">
    <AppleKeyboard @press="last = $event" /><output style="font: 500 13px var(--cu-mono)">{{
      last || 'Press a key'
    }}</output>
  </div>
</template>
```

## 组件源码 · `apple-keyboard.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { ref, useTemplateRef, computed, watch, type Component } from 'vue'
import { useElementSize } from '@vueuse/core'
import {
  ZoomIn,
  ZoomOut,
  SunDim,
  Sun,
  LayoutGrid,
  Search,
  Mic,
  Moon,
  SkipBack,
  Play,
  SkipForward,
  VolumeX,
  Volume1,
  Volume2,
  Fingerprint,
  Command,
  Option,
  Globe,
} from '@lucide/vue'
defineProps<{ disabled?: boolean }>()
const emit = defineEmits<{ press: [key: string] }>()
interface Key {
  label: string
  size: number
  symbol?: string
  icon?: Component
}
const key = (label: string, size = 1, symbol?: string, icon?: Component): Key => ({
  label,
  size,
  symbol,
  icon,
})
const fn = [
  SunDim,
  Sun,
  LayoutGrid,
  Search,
  Mic,
  Moon,
  SkipBack,
  Play,
  SkipForward,
  VolumeX,
  Volume1,
  Volume2,
]
const alpha = (text: string) => [...text].map((v) => key(v))
const row2 = '`1234567890-=',
  upper = '~!@#$%^&*()_+'
const rows = [
  [
    key('esc', 1.5),
    ...fn.map((icon, i) => key('F' + (i + 1), 1, undefined, icon)),
    key('Touch ID', 1.5, undefined, Fingerprint),
  ],
  [...row2].map((v, i) => key(v, 1, upper[i])).concat(key('delete', 2)),
  [key('tab', 1.5), ...alpha('QWERTYUIOP'), key('[', 1, '{'), key(']', 1, '}'), key('\\', 1.5, '|')],
  [
    key('caps lock', 1.75),
    ...alpha('ASDFGHJKL'),
    key(';', 1, ':'),
    key("'", 1, '"'),
    key('return', 2.25),
  ],
  [
    key('shift', 2.25),
    ...alpha('ZXCVBNM'),
    key(',', 1, '<'),
    key('.', 1, '>'),
    key('/', 1, '?'),
    key('shift', 2.75),
  ],
  [
    key('fn', 1, undefined, Globe),
    key('control', 1, '⌃'),
    key('option', 1, undefined, Option),
    key('command', 1.25, undefined, Command),
    key('space', 5.5),
    key('command', 1.25, undefined, Command),
    key('option', 1, undefined, Option),
    key('←'),
    key('vertical'),
    key('→'),
  ],
]
const current = ref('')
const wrapper = useTemplateRef('wrapper')
const { width } = useElementSize(wrapper)
const narrow = computed(() => width.value > 0 && width.value < 421)
const zoomed = ref(false)
watch(narrow, () => {
  zoomed.value = false
})
const codeLookup: Record<string, string> = {
  ' ': 'space',
  ArrowUp: '↑',
  ArrowDown: '↓',
  ArrowLeft: '←',
  ArrowRight: '→',
  Enter: 'return',
  Backspace: 'delete',
  Escape: 'esc',
  Shift: 'shift',
  Meta: 'command',
  Alt: 'option',
  Control: 'control',
  CapsLock: 'caps lock',
}
function down(e: KeyboardEvent) {
  if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') return
  const label = codeLookup[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key)
  const found = rows.flat().find((k) => k.label === label || k.symbol === label)
  if (found || label === '↑' || label === '↓') {
    current.value = found?.label ?? label
    if (!e.repeat) emit('press', current.value)
  }
}
</script>
<template>
  <div
    ref="wrapper"
    class="cu-keyboard"
    :data-enlarged="narrow && zoomed"
    role="group"
    aria-label="Keyboard"
    @keydown="down"
    @keyup="current = ''"
    @focusout="current = ''"
  >
    <div class="cu-key-scroll" :inert="narrow && !zoomed">
      <div class="cu-keyboard-case">
        <div v-for="(row, i) in rows" :key="i" class="cu-key-row">
          <template v-for="(k, j) in row" :key="j">
            <div v-if="k.label === 'vertical'" class="cu-key-column">
              <button
                v-for="a in ['↑', '↓']"
                :key="a"
                type="button"
                :disabled="disabled"
                class="cu-key"
                :data-held="current === a"
                @click="emit('press', a)"
              >
                {{ a }}
              </button>
            </div>
            <button
              v-else
              type="button"
              class="cu-key"
              :class="{
                'cu-key-edge': k.label.length > 1 && i > 0,
                'cu-key-dual': k.symbol || k.icon,
                'cu-key-right': j > row.length / 2,
              }"
              :style="{ flexGrow: k.size }"
              :data-key="k.label"
              :data-held="current === k.label"
              :aria-label="k.label"
              :disabled="disabled"
              @click="emit('press', k.label)"
            >
              <component v-if="k.icon" :is="k.icon" :stroke-width="1.7" />
              <span v-else-if="k.symbol">{{ k.symbol }}</span>
              <span v-if="k.label !== 'space' && k.label !== 'Touch ID'">{{ k.label }}</span>
            </button>
          </template>
        </div>
      </div>
    </div>
    <button v-if="narrow && !disabled" type="button" class="cu-keys-zoom" @click="zoomed = !zoomed">
      <component :is="zoomed ? ZoomOut : ZoomIn" :size="15" aria-hidden="true" />
      {{ zoomed ? 'Fit keyboard' : 'Enlarge keyboard' }}
    </button>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
