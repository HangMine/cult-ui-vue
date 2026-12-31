# Color Picker · Cult UI Vue

Drag across the palette and adjust the hue to update a live gradient swatch.

Install color-picker.json to use the component in your own layout. Choose Include demo (color-picker-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/color-picker/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/color-picker.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/color-picker-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/color-picker.json
```

`src/cult-ui/items/color-picker.ts`

Vite · `src/App.vue`

```ts
import { ColorPicker } from './cult-ui/items/color-picker'
```

```vue
<script setup lang="ts">
import { ColorPicker } from './cult-ui/items/color-picker'
import { ref } from 'vue'
const color = ref('#7254E2')
</script>
<template>
  <div style="display: grid; width: min(100%, 252px); gap: 12px">
    <div
      :style="{
        background:
          'linear-gradient(145deg, color-mix(in srgb, ' + color + ' 52%, white), ' + color + ')',
        height: '116px',
        borderRadius: '18px',
        boxShadow: 'inset 0 0 0 1px #0001,0 10px 20px #10132219',
      }"
    />
    <ColorPicker v-model="color" format="hex" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ColorPicker } from '~~/src/cult-ui/items/color-picker'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/color-picker`

### Optional shadcn-vue block

Uses the host controls with Tailwind CSS v4. Decline overwrites to keep your customizations.

`button`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/color-picker-shadcn.json
```

`src/cult-ui/shadcn/ColorPickerShadcn.vue`

```ts
import ColorPickerShadcn from './cult-ui/shadcn/ColorPickerShadcn.vue'
```

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ColorPicker } from 'cult-ui-vue/color-picker'
import 'cult-ui-vue/styles/color-picker.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/color-picker.css'
import { ColorPicker } from 'cult-ui-vue/color-picker'
import { ref } from 'vue'
const color = ref('#7254E2')
</script>
<template>
  <div style="display: grid; width: min(100%, 252px); gap: 12px">
    <div
      :style="{
        background:
          'linear-gradient(145deg, color-mix(in srgb, ' + color + ' 52%, white), ' + color + ')',
        height: '116px',
        borderRadius: '18px',
        boxShadow: 'inset 0 0 0 1px #0001,0 10px 20px #10132219',
      }"
    />
    <ColorPicker v-model="color" format="hex" />
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/color-picker-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./color-picker-demo.json
```

`src/cult-ui/examples/color-picker.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ColorPickerDemo from './cult-ui/examples/color-picker.vue'
</script>

<template>
  <ColorPickerDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ColorPickerDemo from '~~/src/cult-ui/examples/color-picker.vue'
</script>

<template>
  <ColorPickerDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ColorPicker`
- `modelValue?: string`
- `color?: string`
- `defaultColor?: string`
- `format?: "hsl" | "hex"`
- `presets?: string[]`
- `disabled?: boolean`
- `label?: string`
- `@change (color: string) => void`
- `@update:modelValue (color: string) => void`
- `@update:color (color: string) => void`
- `#trigger { color, hex }`
- `#default { color, hex }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { ColorPicker } from './cult-ui/items/color-picker'
import { ref } from 'vue'
const color = ref('#7254E2')
</script>
<template>
  <div style="display: grid; width: min(100%, 252px); gap: 12px">
    <div
      :style="{
        background:
          'linear-gradient(145deg, color-mix(in srgb, ' + color + ' 52%, white), ' + color + ')',
        height: '116px',
        borderRadius: '18px',
        boxShadow: 'inset 0 0 0 1px #0001,0 10px 20px #10132219',
      }"
    />
    <ColorPicker v-model="color" format="hex" />
  </div>
</template>
```

## Component source · `color-picker.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { isImeKey } from '../shared/keyboard'
import { computed, ref, watch } from 'vue'
import { Check, ChevronsUpDown } from '@lucide/vue'
import { PopoverRoot, PopoverTrigger as Trigger, PopoverPortal, PopoverContent } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const PopoverTrigger = withNativeAttrs('button', Trigger)
import { hexToHsl, hslToHex } from '../shared/color'
import { clamp, useControllable } from '../shared/model'
const props = withDefaults(
  defineProps<{
    modelValue?: string
    color?: string
    defaultColor?: string
    format?: 'hsl' | 'hex'
    presets?: string[]
    disabled?: boolean
    label?: string
  }>(),
  {
    defaultColor: '#007AFF',
    format: 'hsl',
    label: 'Choose color',
    presets: () => [
      '#FF3B30',
      '#FF9500',
      '#FFCC00',
      '#4CD964',
      '#5AC8FA',
      '#007AFF',
      '#5856D6',
      '#FF2D55',
      '#8E8E93',
      '#EFEFF4',
      '#E5E5EA',
      '#D1D1D6',
    ],
  },
)
const emit = defineEmits<{
  'update:modelValue': [color: string]
  'update:color': [color: string]
  change: [color: string]
}>()
const color = useControllable(
  () => props.modelValue ?? props.color,
  props.defaultColor,
  (v) => {
    emit('update:modelValue', v)
    emit('update:color', v)
    emit('change', v)
  },
)
type Triplet = [number, number, number]
function parse(input: string): Triplet | undefined {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(input.trim())?.[1]
  if (hex) return hexToHsl(hex.length === 3 ? hex.replace(/./g, (digit) => digit + digit) : hex)
  const m =
    /^hsl\(\s*(-?\d+(?:\.\d+)?)(?:deg)?[\s,]+(\d+(?:\.\d+)?)%[\s,]+(\d+(?:\.\d+)?)%\s*\)$/i.exec(
      input.trim(),
    )
  if (m && Number(m[2]) <= 100 && Number(m[3]) <= 100)
    return [((Number(m[1]) % 360) + 360) % 360, Number(m[2]), Number(m[3])]
}
const channels = ref<Triplet>(parse(color.value) ?? [0, 0, 0])
const text = ref(color.value)
const hex = computed(() =>
  /^#[a-f0-9]{6}$/i.test(color.value)
    ? color.value.toUpperCase()
    : hslToHex(...channels.value).toUpperCase(),
)
watch(color, (v) => {
  const c = parse(v)
  if (c) {
    channels.value = c
    text.value = v
  }
})
function pick(h: number, s: number, l: number) {
  channels.value = [h, s, l]
  const v =
    props.format === 'hex'
      ? hslToHex(h, s, l).toUpperCase()
      : `hsl(${h.toFixed(1)}, ${s.toFixed(1)}%, ${l.toFixed(1)}%)`
  text.value = v
  color.value = v
}
function choose(v: string) {
  const c = parse(v)
  if (!c) return
  if (props.format === 'hex' && /^#[a-f0-9]{6}$/i.test(v.trim())) {
    text.value = v.trim().toUpperCase()
    color.value = text.value
    channels.value = c
  } else pick(...c)
}
function drag(e: PointerEvent) {
  const el = e.currentTarget as HTMLElement
  if (e.type === 'pointerdown' && e.button === 0) el.setPointerCapture(e.pointerId)
  if (!el.hasPointerCapture(e.pointerId)) return
  const r = el.getBoundingClientRect()
  pick(
    channels.value[0],
    clamp(Math.round((100 * (e.clientX - r.left)) / r.width), 0, 100),
    clamp(Math.round((100 * (r.bottom - e.clientY)) / r.height), 0, 100),
  )
}
</script>
<template>
  <PopoverRoot>
    <PopoverTrigger
      v-if="$slots.trigger"
      as-child
      :disabled="disabled"
      :aria-label="label + ' ' + color"
    >
      <slot name="trigger" :color="color" :hex="hex" />
    </PopoverTrigger>
    <PopoverTrigger
      v-else
      :disabled="disabled"
      class="cu-action cu-subtle cu-pick-trigger"
      :aria-label="label + ' ' + color"
    >
      <slot :color="color" :hex="hex"
        ><span :style="{ background: color }" /><code>{{ hex }}</code
        ><ChevronsUpDown :size="14"
      /></slot>
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        class="cu-picker cu-note-panel"
        :aria-label="label"
        :side-offset="9"
        :collision-padding="10"
      >
        <div
          class="cu-pick-field"
          :style="{ '--chosen-hue': channels[0] }"
          @pointerdown="drag"
          @pointermove="drag"
        >
          <span :style="{ left: channels[1] + '%', top: 100 - channels[2] + '%', background: color }" />
        </div>
        <input
          class="cu-hue"
          aria-label="Hue"
          type="range"
          min="0"
          max="359"
          :value="channels[0]"
          @input="pick(Number(($event.target as HTMLInputElement).value), channels[1], channels[2])"
        />
        <div class="cu-sr-only cu-color-access">
          <label
            >Saturation<input
              type="range"
              min="0"
              max="100"
              :value="channels[1]"
              @input="
                pick(channels[0], Number(($event.target as HTMLInputElement).value), channels[2])
              "
          /></label>
          <label
            >Lightness<input
              type="range"
              min="0"
              max="100"
              :value="channels[2]"
              @input="
                pick(channels[0], channels[1], Number(($event.target as HTMLInputElement).value))
              "
          /></label>
        </div>
        <input
          aria-label="HEX or HSL"
          class="cu-flow-input"
          v-model="text"
          :aria-invalid="!parse(text)"
          @keydown.enter="!isImeKey($event) && choose(text)"
          @change="choose(text)"
          @blur="text = color"
        />
        <div class="cu-palette">
          <button
            v-for="preset of presets"
            :key="preset"
            type="button"
            :style="{ background: preset }"
            :aria-label="preset"
            :aria-pressed="preset.toUpperCase() === hex"
            @click="choose(preset)"
          >
            <Check v-if="preset.toUpperCase() === hex" :size="14" />
          </button>
        </div>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
