# Border Beam Button · Cult UI Vue

Click Generate to change the color of the light moving around the button border.

Install border-beam-button.json to use the component in your own layout. Choose Include demo (border-beam-button-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/border-beam-button/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-button.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/border-beam-button-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-button.json
```

`src/cult-ui/items/border-beam-button.ts`

Vite · `src/App.vue`

```ts
import { BorderBeamButton } from './cult-ui/items/border-beam-button'
```

```vue
<script setup lang="ts">
import { BorderBeamButton } from './cult-ui/items/border-beam-button'
</script>

<template>
  <BorderBeamButton color-variant="sunset">Generate</BorderBeamButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BorderBeamButton } from '~~/src/cult-ui/items/border-beam-button'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/border-beam-button`

### Optional shadcn-vue block

Uses the host controls with Tailwind CSS v4. Decline overwrites to keep your customizations.

`button`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-button-shadcn.json
```

`src/cult-ui/shadcn/BorderBeamButtonShadcn.vue`

```ts
import BorderBeamButtonShadcn from './cult-ui/shadcn/BorderBeamButtonShadcn.vue'
```

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BorderBeamButton } from 'cult-ui-vue/border-beam-button'
import 'cult-ui-vue/styles/border-beam-button.css'
```

```vue
<script setup lang="ts">
import { BorderBeamButton } from 'cult-ui-vue/border-beam-button'
import 'cult-ui-vue/styles/border-beam-button.css'
</script>

<template>
  <BorderBeamButton color-variant="sunset">Generate</BorderBeamButton>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-button-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./border-beam-button-demo.json
```

`src/cult-ui/examples/border-beam-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BorderBeamButtonDemo from './cult-ui/examples/border-beam-button.vue'
</script>

<template>
  <BorderBeamButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BorderBeamButtonDemo from '~~/src/cult-ui/examples/border-beam-button.vue'
</script>

<template>
  <BorderBeamButtonDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BorderBeamButton`
- `asChild?: boolean`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `size?: string`
- `variant?: string`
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

### `BorderBeamIconButton`
- `asChild?: boolean`
- `active?: boolean`
- `colorVariant?: "colorful" | "mono" | "ocean" | "sunset"`
- `theme?: BorderBeamTheme`
- `size?: string`
- `variant?: string`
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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { BorderBeamButton, BorderBeamIconButton } from './cult-ui/items/border-beam-button'
import { ArrowRight, Sparkles } from '@lucide/vue'
import { ref } from 'vue'
const n = ref(0),
  colors = ['colorful', 'ocean', 'sunset', 'mono'] as const
</script>
<template>
  <div class="cu-inline">
    <BorderBeamButton :color-variant="colors[n]" @click="n = (n + 1) % colors.length"
      ><Sparkles :size="16" />Generate</BorderBeamButton
    ><BorderBeamIconButton
      :color-variant="colors[n]"
      variant="outline"
      aria-label="Next color"
      @click="n = (n + 1) % colors.length"
      ><ArrowRight :size="16"
    /></BorderBeamIconButton>
  </div>
</template>
```

## Component source · `border-beam-button.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import { defineComponent, h, mergeProps } from 'vue'
import { Primitive } from 'reka-ui'
import { beamProps, useBeam } from '../shared/beam'
function createButton(icon: boolean) {
  return withNativeAttrs(
    'button',
    defineComponent({
      name: icon ? 'BorderBeamIconButton' : 'BorderBeamButton',
      inheritAttrs: false,
      props: { ...beamProps, variant: String, size: String, asChild: Boolean },
      emits: ['activate', 'deactivate'],
      setup(p, { slots, attrs, emit }) {
        const beam = useBeam(p, emit, 'sm', icon)
        return () =>
          h('span', { ...beam.host(), class: ['cu-beam cu-beam-button', p.borderBeamClassName] }, [
            h(
              Primitive,
              mergeProps(
                {
                  as: 'button',
                  asChild: p.asChild,
                  type: p.asChild ? undefined : 'button',
                  // A slotted control can own its full appearance and data attributes.
                  ...(p.asChild && p.variant === 'unstyled'
                    ? {}
                    : {
                        class: 'cu-press cu-chrome-button',
                        'data-variant': p.variant,
                        'data-size': p.size ?? (icon ? 'icon-sm' : 'default'),
                      }),
                },
                attrs,
              ),
              slots,
            ),
            beam.overlay(),
          ])
      },
    }),
  )
}
export const BorderBeamButton = createButton(false)
export const BorderBeamIconButton = createButton(true)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
