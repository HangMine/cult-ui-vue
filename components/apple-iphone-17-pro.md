# Apple iPhone 17 Pro Max · Cult UI Vue

Change the phone frame color and resize the Dynamic Island in a device mockup.

Install apple-iphone-17-pro.json to use the component in your own layout. Choose Include demo (apple-iphone-17-pro-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/apple-iphone-17-pro/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/apple-iphone-17-pro.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/apple-iphone-17-pro-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-iphone-17-pro.json
```

`src/cult-ui/items/apple-iphone-17-pro.ts`

Vite · `src/App.vue`

```ts
import { IPhone17ProMax } from './cult-ui/items/apple-iphone-17-pro'
```

```vue
<script setup lang="ts">
import { IPhone17ProMax } from './cult-ui/items/apple-iphone-17-pro'
import { ref } from 'vue'
const sizes = ['default', 'compact', 'expanded', 'large', 'ultra'] as const,
  colors = ['graphite', 'silver', 'gold', 'blue'] as const
const size = ref<(typeof sizes)[number]>('default'),
  frame = ref<(typeof colors)[number]>('gold')
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 20px; width: 100%">
    <IPhone17ProMax :frame-color="frame" v-model:dynamic-island-size="size" />
    <div class="cu-inline" style="justify-content: center">
      <select class="cu-action cu-subtle" v-model="size" aria-label="Island size">
        <option v-for="v in sizes" :key="v">{{ v }}</option>
      </select>
      <select class="cu-action cu-subtle" v-model="frame" aria-label="Frame color">
        <option v-for="v in colors" :key="v">{{ v }}</option>
      </select>
    </div>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { IPhone17ProMax } from '~~/src/cult-ui/items/apple-iphone-17-pro'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/apple-iphone-17-pro`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { IPhone17ProMax } from 'cult-ui-vue/apple-iphone-17-pro'
import 'cult-ui-vue/styles/apple-iphone-17-pro.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/apple-iphone-17-pro.css'
import { IPhone17ProMax } from 'cult-ui-vue/apple-iphone-17-pro'
import { ref } from 'vue'
const sizes = ['default', 'compact', 'expanded', 'large', 'ultra'] as const,
  colors = ['graphite', 'silver', 'gold', 'blue'] as const
const size = ref<(typeof sizes)[number]>('default'),
  frame = ref<(typeof colors)[number]>('gold')
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 20px; width: 100%">
    <IPhone17ProMax :frame-color="frame" v-model:dynamic-island-size="size" />
    <div class="cu-inline" style="justify-content: center">
      <select class="cu-action cu-subtle" v-model="size" aria-label="Island size">
        <option v-for="v in sizes" :key="v">{{ v }}</option>
      </select>
      <select class="cu-action cu-subtle" v-model="frame" aria-label="Frame color">
        <option v-for="v in colors" :key="v">{{ v }}</option>
      </select>
    </div>
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/apple-iphone-17-pro-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./apple-iphone-17-pro-demo.json
```

`src/cult-ui/examples/apple-iphone-17-pro.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import IPhone17ProMaxDemo from './cult-ui/examples/apple-iphone-17-pro.vue'
</script>

<template>
  <IPhone17ProMaxDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import IPhone17ProMaxDemo from '~~/src/cult-ui/examples/apple-iphone-17-pro.vue'
</script>

<template>
  <IPhone17ProMaxDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `IPhone17ProMax`
- `dynamicIslandSize?: DynamicIslandSize`
- `frameColor?: "gold" | "silver" | "graphite" | "blue"`
- `showStatusBar?: boolean`
- `showHomeIndicator?: boolean`
- `time?: string`
- `batteryLevel?: number`
- `signalStrength?: number`
- `className?: string`
- `@dynamicIslandTap () => void`
- `@screenTap () => void`
- `@update:dynamicIslandSize (size: DynamicIslandSize) => void`
- `#default`
- `#dynamicIslandContent { size, toggle }`

### `AppleIPhone17Pro`
- `dynamicIslandSize?: DynamicIslandSize`
- `frameColor?: "gold" | "silver" | "graphite" | "blue"`
- `showStatusBar?: boolean`
- `showHomeIndicator?: boolean`
- `time?: string`
- `batteryLevel?: number`
- `signalStrength?: number`
- `className?: string`
- `@dynamicIslandTap () => void`
- `@screenTap () => void`
- `@update:dynamicIslandSize (size: DynamicIslandSize) => void`
- `#default`
- `#dynamicIslandContent { size, toggle }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { IPhone17ProMax } from './cult-ui/items/apple-iphone-17-pro'
import { ref } from 'vue'
const sizes = ['default', 'compact', 'expanded', 'large', 'ultra'] as const,
  colors = ['graphite', 'silver', 'gold', 'blue'] as const
const size = ref<(typeof sizes)[number]>('default'),
  frame = ref<(typeof colors)[number]>('gold')
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 20px; width: 100%">
    <IPhone17ProMax :frame-color="frame" v-model:dynamic-island-size="size" />
    <div class="cu-inline" style="justify-content: center">
      <select class="cu-action cu-subtle" v-model="size" aria-label="Island size">
        <option v-for="v in sizes" :key="v">{{ v }}</option>
      </select>
      <select class="cu-action cu-subtle" v-model="frame" aria-label="Frame color">
        <option v-for="v in colors" :key="v">{{ v }}</option>
      </select>
    </div>
  </div>
</template>
```

## Component source · `apple-iphone-17-pro.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { ref, computed, watch, getCurrentInstance } from 'vue'
import { Pause, SkipBack, SkipForward, Wifi, AudioLines, Radio } from '@lucide/vue'
import { FRAME_COLORS, DYNAMIC_ISLAND_SIZES, type DynamicIslandSize } from '../shared/phone'
import { clamp } from '../shared/model'
const p = withDefaults(
  defineProps<{
    dynamicIslandSize?: DynamicIslandSize
    frameColor?: keyof typeof FRAME_COLORS
    showStatusBar?: boolean
    showHomeIndicator?: boolean
    time?: string
    batteryLevel?: number
    signalStrength?: number
    className?: string
  }>(),
  {
    dynamicIslandSize: 'default',
    frameColor: 'graphite',
    showStatusBar: true,
    showHomeIndicator: true,
    time: '9:41',
    batteryLevel: 94,
    signalStrength: 2,
  },
)
const emit = defineEmits<{
  dynamicIslandTap: []
  screenTap: []
  'update:dynamicIslandSize': [size: DynamicIslandSize]
}>()
const current = ref(p.dynamicIslandSize),
  vm = getCurrentInstance()
watch(
  () => p.dynamicIslandSize,
  (v) => (current.value = v),
)
const detail = computed(() => current.value !== 'default' && current.value !== 'compact')
const size = computed(() => DYNAMIC_ISLAND_SIZES[current.value])
const color = computed(() => FRAME_COLORS[p.frameColor])
function tap() {
  const next = current.value === 'default' ? 'expanded' : 'default'
  if (!vm?.vnode.props?.onDynamicIslandTap) current.value = next
  emit('dynamicIslandTap')
  emit('update:dynamicIslandSize', next)
}
</script>
<template>
  <div
    class="cu-phone"
    :class="className"
    :data-frame="frameColor"
    :style="{ '--rail': color.button, '--titanium': color.gradient }"
  >
    <div class="cu-phone-frame">
      <i v-for="i in 4" :key="i" class="cu-phone-rail" aria-hidden="true" />
      <div class="cu-phone-display">
        <div class="cu-phone-wallpaper" @click="emit('screenTap')">
          <slot
            ><div class="cu-phone-time"><small>Tuesday, April 1</small>{{ time }}</div></slot
          >
        </div>
        <div v-if="showStatusBar" class="cu-phone-status" :data-hidden="detail">
          <strong>{{ time }}</strong>
          <div class="cu-phone-indicators">
            <span class="cu-phone-signal"
              ><i
                v-for="n in 4"
                :key="n"
                :style="{ height: n * 0.65 + 1 + 'cqi', opacity: signalStrength >= n ? 1 : 0.32 }"
            /></span>
            <Wifi :size="16" />
            <span class="cu-phone-battery" :title="batteryLevel + '%'"
              ><i :style="{ width: clamp(batteryLevel, 0, 100) + '%' }"
            /></span>
          </div>
        </div>
        <div
          role="button"
          aria-label="Dynamic Island"
          :aria-expanded="detail"
          tabindex="0"
          class="cu-phone-island"
          :data-size="current"
          :style="{
            width: size.width / 3.36 + 'cqi',
            height: size.height / 3.36 + 'cqi',
            borderRadius: size.borderRadius / 3.36 + 'cqi',
          }"
          @click.stop="tap"
          @keydown.enter.prevent.self="tap"
          @keydown.space.prevent.self="tap"
        >
          <slot name="dynamicIslandContent" :size="current" :toggle="tap">
            <div v-if="detail" class="cu-phone-media" :key="current" aria-hidden="true">
              <div class="cu-phone-song">
                <span class="cu-album"><AudioLines :size="18" /></span>
                <div><small>RY X</small><b>Only</b></div>
                <span class="cu-pause"><Pause :size="15" fill="currentColor" /></span>
              </div>
              <template v-if="current !== 'expanded'"
                ><div class="cu-phone-track" />
                <div class="cu-phone-timing"><small>1:42</small><small>−2:16</small></div></template
              >
              <div v-if="current === 'ultra'" class="cu-phone-skip">
                <SkipBack :size="20" /><Pause :size="22" fill="currentColor" /><SkipForward
                  :size="20"
                /><Radio :size="16" />
              </div>
            </div>
            <span v-else class="cu-phone-camera" aria-hidden="true" />
          </slot>
        </div>
        <div v-if="showHomeIndicator" class="cu-phone-indicator" />
      </div>
    </div>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
