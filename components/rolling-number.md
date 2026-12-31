# Rolling Number · Cult UI Vue

Add or subtract 257 and see individual digits roll into place with spring motion.

Install rolling-number.json to use the component in your own layout. Choose Include demo (rolling-number-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/rolling-number/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/rolling-number.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/rolling-number-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/rolling-number`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/rolling-number-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `RollingNumber`
- `value: number` (required)
- `mass?: number`
- `stiffness?: number`
- `damping?: number`
- `precision?: number`
- `format?: ((value: number) => string)`
- `locale?: string`
- `@animationStart () => void`
- `@animationComplete () => void`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `rolling-number.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
