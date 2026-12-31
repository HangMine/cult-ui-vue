# Apple Keyboard · Cult UI Vue

Press a key on the virtual keyboard and inspect its emitted value below the keys.

Install apple-keyboard.json to use the component in your own layout. Choose Include demo (apple-keyboard-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/apple-keyboard/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/apple-keyboard.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/apple-keyboard-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/apple-keyboard`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-keyboard-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `AppleKeyboard`
- `disabled?: boolean`
- `@press (key: string) => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `apple-keyboard.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
