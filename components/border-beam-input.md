# Border Beam Input · Cult UI Vue

Compare an email field with a pill-shaped search box and a built-in clear button.

Install border-beam-input.json to use the component in your own layout. Choose Include demo (border-beam-input-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/border-beam-input/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-input.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/border-beam-input-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-input.json
```

`src/cult-ui/items/border-beam-input.ts`

Vite · `src/App.vue`

```ts
import { BorderBeamInput } from './cult-ui/items/border-beam-input'
```

```vue
<script setup lang="ts">
import { BorderBeamInput } from './cult-ui/items/border-beam-input'
</script>

<template>
  <BorderBeamInput aria-label="Email" placeholder="Email" color-variant="sunset" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BorderBeamInput } from '~~/src/cult-ui/items/border-beam-input'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/border-beam-input`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BorderBeamInput } from 'cult-ui-vue/border-beam-input'
import 'cult-ui-vue/styles/border-beam-input.css'
```

```vue
<script setup lang="ts">
import { BorderBeamInput } from 'cult-ui-vue/border-beam-input'
import 'cult-ui-vue/styles/border-beam-input.css'
</script>

<template>
  <BorderBeamInput aria-label="Email" placeholder="Email" color-variant="sunset" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-input-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./border-beam-input-demo.json
```

`src/cult-ui/examples/border-beam-input.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BorderBeamInputDemo from './cult-ui/examples/border-beam-input.vue'
</script>

<template>
  <BorderBeamInputDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BorderBeamInputDemo from '~~/src/cult-ui/examples/border-beam-input.vue'
</script>

<template>
  <BorderBeamInputDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BorderBeamInput`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `pill?: boolean`
- `modelValue?: string | number`
- `beamSize?: "md" | "line" | "sm" | "lg"`
- `staticColors?: boolean | string[]`
- `duration?: number`
- `borderRadius?: string | number`
- `brightness?: number`
- `saturation?: number`
- `hueRange?: number | number[]`
- `strength?: number`
- `borderBeamStyle?: CSSProperties`
- `borderBeamClassName?: string`
- `@update:modelValue (...args: any[]) => void`
- `@activate (...args: any[]) => void`
- `@deactivate (...args: any[]) => void`
- `#prefix`
- `#suffix`

### `BorderBeamInputGroup`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `pill?: boolean`
- `beamSize?: "md" | "line" | "sm" | "lg"`
- `staticColors?: boolean | string[]`
- `duration?: number`
- `borderRadius?: string | number`
- `brightness?: number`
- `saturation?: number`
- `hueRange?: number | number[]`
- `strength?: number`
- `borderBeamStyle?: CSSProperties`
- `borderBeamClassName?: string`
- `@activate (...args: any[]) => void`
- `@deactivate (...args: any[]) => void`
- `#default`

### `BorderBeamInputGroupAddon`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamInputGroupButton`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamInputGroupInput`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `pill?: boolean`
- `modelValue?: string | number`
- `beamSize?: "md" | "line" | "sm" | "lg"`
- `staticColors?: boolean | string[]`
- `duration?: number`
- `borderRadius?: string | number`
- `brightness?: number`
- `saturation?: number`
- `hueRange?: number | number[]`
- `strength?: number`
- `borderBeamStyle?: CSSProperties`
- `borderBeamClassName?: string`
- `@update:modelValue (...args: any[]) => void`
- `@activate (...args: any[]) => void`
- `@deactivate (...args: any[]) => void`
- `#prefix`
- `#suffix`

### `BorderBeamInputGroupText`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `BorderBeamInputGroupTextarea`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `pill?: boolean`
- `modelValue?: string | number`
- `beamSize?: "md" | "line" | "sm" | "lg"`
- `staticColors?: boolean | string[]`
- `duration?: number`
- `borderRadius?: string | number`
- `brightness?: number`
- `saturation?: number`
- `hueRange?: number | number[]`
- `strength?: number`
- `borderBeamStyle?: CSSProperties`
- `borderBeamClassName?: string`
- `@update:modelValue (...args: any[]) => void`
- `@activate (...args: any[]) => void`
- `@deactivate (...args: any[]) => void`
- `#prefix`
- `#suffix`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { BorderBeamInput, BorderBeamInputGroup, BorderBeamInputGroupInput, BorderBeamInputGroupAddon, BorderBeamInputGroupButton } from './cult-ui/items/border-beam-input'
import { Search, X } from '@lucide/vue'
import { ref } from 'vue'
const email = ref(''),
  query = ref('')
</script>
<template>
  <div style="display: grid; gap: 16px; width: min(320px, 100%)">
    <BorderBeamInput
      aria-label="Email"
      placeholder="hello@example.com"
      color-variant="sunset"
      v-model="email"
    />
    <BorderBeamInputGroup pill color-variant="ocean"
      ><BorderBeamInputGroupAddon><Search :size="16" /></BorderBeamInputGroupAddon
      ><BorderBeamInputGroupInput
        placeholder="Search components"
        aria-label="Search"
        v-model="query" /><BorderBeamInputGroupButton aria-label="Clear" @click="query = ''"
        ><X :size="14" /></BorderBeamInputGroupButton
    ></BorderBeamInputGroup>
  </div>
</template>
```

## Component source · `border-beam-input.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps } from 'vue'
import { beamProps, useBeam } from '../shared/beam'
import { part } from '../shared/primitive'
function control<Tag extends 'input' | 'textarea'>(name: string, tag: Tag, shell = false) {
  return withNativeAttrs(
    tag,
    defineComponent({
      name,
      slots: Object as SlotsType<{ prefix?: Slot; suffix?: Slot }>,
      inheritAttrs: false,
      props: { ...beamProps, pill: Boolean, modelValue: [String, Number] },
      emits: ['activate', 'deactivate', 'update:modelValue'],
      setup(p, { attrs, emit, slots, expose }) {
        const beam = shell ? useBeam(p, emit, 'line') : null
        let field: HTMLInputElement | HTMLTextAreaElement | null
        expose({ focus: () => field?.focus(), select: () => field?.select() })
        return () => {
          const input = h(
            tag,
            mergeProps(
              {
                class: 'cu-beam-field',
                value: p.modelValue,
                ref: (node: unknown) => {
                  field = node as HTMLInputElement
                },
                onInput: (e: Event) => emit('update:modelValue', (e.target as HTMLInputElement).value),
              },
              attrs,
            ),
          )
          return beam
            ? h(
                'span',
                {
                  ...beam.host(),
                  class: ['cu-beam cu-beam-group', p.borderBeamClassName],
                  'data-pill': p.pill,
                },
                [slots.prefix?.(), input, slots.suffix?.(), beam.overlay()],
              )
            : input
        }
      },
    }),
  )
}
export const BorderBeamInput = control('BorderBeamInput', 'input', true)
export const BorderBeamInputGroupInput = control('BorderBeamInputGroupInput', 'input')
export const BorderBeamInputGroupTextarea = control('BorderBeamInputGroupTextarea', 'textarea')
export const BorderBeamInputGroup = defineComponent({
  name: 'BorderBeamInputGroup',
  slots: Object as SlotsType<{ default?: Slot }>,
  props: { ...beamProps, pill: Boolean },
  emits: ['activate', 'deactivate'],
  setup(p, { emit, slots }) {
    const beam = useBeam(p, emit, 'line')
    return () =>
      h(
        'div',
        {
          ...beam.host(),
          role: 'group',
          class: ['cu-beam cu-beam-group', p.borderBeamClassName],
          'data-pill': p.pill,
        },
        [slots.default?.(), beam.overlay()],
      )
  },
})
export const BorderBeamInputGroupAddon = part('BorderBeamInputGroupAddon', 'span', 'cu-beam-addon')
export const BorderBeamInputGroupText = part('BorderBeamInputGroupText', 'span', 'cu-beam-text')
export const BorderBeamInputGroupButton = part('BorderBeamInputGroupButton', 'button', 'cu-icon-btn', {
  type: 'button',
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
