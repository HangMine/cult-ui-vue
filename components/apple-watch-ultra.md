# Apple Watch Ultra · Cult UI Vue

Rotate the compass on a watch face and inspect the heading, altitude and temperature.

Install apple-watch-ultra.json to use the component in your own layout. Choose Include demo (apple-watch-ultra-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/apple-watch-ultra/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/apple-watch-ultra.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/apple-watch-ultra-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/apple-watch-ultra`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-watch-ultra-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { AppleWatchUltra } from './cult-ui/items/apple-watch-ultra'
</script>
<template>
  <AppleWatchUltra />
</template>
```

## Component source · `apple-watch-ultra.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
