# Halo Input · Cult UI Vue

Compare a single-line email input with a multiline field and add a leading icon through a slot.

Install halo-input.json to use the component in your own layout. Choose Include demo (halo-input-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-input/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-input.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-input-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-input.json
```

`src/cult-ui/items/halo-input.ts`

Vite · `src/App.vue`

```ts
import { HaloInput } from './cult-ui/items/halo-input'
```

```vue
<script setup lang="ts">
import { HaloInput } from './cult-ui/items/halo-input'
</script>

<template>
  <HaloInput aria-label="Email" placeholder="Your email" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloInput } from '~~/src/cult-ui/items/halo-input'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-input`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloInput } from 'cult-ui-vue/halo-input'
import 'cult-ui-vue/styles/halo-input.css'
```

```vue
<script setup lang="ts">
import { HaloInput } from 'cult-ui-vue/halo-input'
import 'cult-ui-vue/styles/halo-input.css'
</script>

<template>
  <HaloInput aria-label="Email" placeholder="Your email" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-input-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-input-demo.json
```

`src/cult-ui/examples/halo-input.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloInputDemo from './cult-ui/examples/halo-input.vue'
</script>

<template>
  <HaloInputDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloInputDemo from '~~/src/cult-ui/examples/halo-input.vue'
</script>

<template>
  <HaloInputDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloInput`
- `invalid?: boolean`
- `translucent?: boolean`
- `modelValue?: string | number`
- `value?: string | number`
- `defaultValue?: string | number`
- `shellClassName?: string`
- `innerRowClassName?: string`
- `innerClassName?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `#leading`
- `#leadingSlot`
- `#trailing`
- `#trailingSlot`

### `HaloTextarea`
- `invalid?: boolean`
- `translucent?: boolean`
- `modelValue?: string | number`
- `value?: string | number`
- `defaultValue?: string | number`
- `shellClassName?: string`
- `innerRowClassName?: string`
- `innerClassName?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `#leading`
- `#leadingSlot`
- `#trailing`
- `#trailingSlot`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloInput, HaloTextarea } from './cult-ui/items/halo-input'
import { Mail } from '@lucide/vue'
</script>
<template>
  <div style="display: grid; gap: 12px; width: min(280px, 100%)">
    <HaloInput aria-label="Email" placeholder="Your email"
      ><template #leading><Mail :size="16" /></template
    ></HaloInput>
    <HaloTextarea aria-label="Notes" placeholder="Leave a note…" :rows="3" />
  </div>
</template>
```

## Component source · `halo-input.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps, ref } from 'vue'
import { useControllable } from '../shared/model'
function control<Tag extends 'input' | 'textarea'>(name: string, tag: Tag) {
  return withNativeAttrs(
    tag,
    defineComponent({
      name,
      slots: Object as SlotsType<{
        leading?: Slot
        leadingSlot?: Slot
        trailing?: Slot
        trailingSlot?: Slot
      }>,
      inheritAttrs: false,
      props: {
        modelValue: [String, Number],
        value: [String, Number],
        defaultValue: [String, Number],
        invalid: Boolean,
        translucent: { type: Boolean, default: true },
        shellClassName: String,
        innerRowClassName: String,
        innerClassName: String,
      },
      emits: ['update:modelValue', 'update:value'],
      setup(p, { slots, expose, emit, attrs }) {
        const el = ref<HTMLInputElement | HTMLTextAreaElement>()
        const current = useControllable(
          () => p.modelValue ?? p.value,
          p.defaultValue ?? '',
          (v) => {
            emit('update:modelValue', v)
            emit('update:value', v)
          },
        )
        expose({
          el,
          focus: () => el.value?.focus(),
          select: () => el.value?.select(),
          blur: () => el.value?.blur(),
        })
        return () =>
          h(
            'div',
            {
              class: ['cu-halo', 'cu-input-wrap', p.shellClassName],
              'data-solid': !p.translucent,
              'data-invalid': p.invalid || attrs['aria-invalid'] === 'true',
            },
            [
              h('div', { class: ['cu-input-row', p.innerRowClassName, p.innerClassName] }, [
                slots.leading?.() ?? slots.leadingSlot?.(),
                h(
                  tag,
                  mergeProps(
                    {
                      class: 'cu-input',
                      ref: el,
                      'aria-invalid': p.invalid || undefined,
                      value: current.value,
                      onInput: (e: Event) => {
                        const input = e.target as HTMLInputElement
                        if (!(e as InputEvent).isComposing) current.value = input.value
                      },
                      onCompositionend: (e: CompositionEvent) => {
                        const value = (e.target as HTMLInputElement).value
                        if (current.value !== value) current.value = value
                      },
                    },
                    attrs,
                  ),
                ),
                slots.trailing?.() ?? slots.trailingSlot?.(),
              ]),
            ],
          )
      },
    }),
  )
}
export const HaloInput = control('HaloInput', 'input')
export const HaloTextarea = control('HaloTextarea', 'textarea')
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
