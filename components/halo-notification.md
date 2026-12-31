# Halo Notification · Cult UI Vue

Dismiss a software update notice and bring it back with a button.

Install halo-notification.json to use the component in your own layout. Choose Include demo (halo-notification-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-notification/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-notification.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-notification-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-notification.json
```

`src/cult-ui/items/halo-notification.ts`

Vite · `src/App.vue`

```ts
import { HaloPolishedNotification } from './cult-ui/items/halo-notification'
```

```vue
<script setup lang="ts">
import { HaloPolishedNotification } from './cult-ui/items/halo-notification'
</script>

<template>
  <HaloPolishedNotification title="All changes saved" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloPolishedNotification } from '~~/src/cult-ui/items/halo-notification'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-notification`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloPolishedNotification } from 'cult-ui-vue/halo-notification'
import 'cult-ui-vue/styles/halo-notification.css'
```

```vue
<script setup lang="ts">
import { HaloPolishedNotification } from 'cult-ui-vue/halo-notification'
import 'cult-ui-vue/styles/halo-notification.css'
</script>

<template>
  <HaloPolishedNotification title="All changes saved" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-notification-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-notification-demo.json
```

`src/cult-ui/examples/halo-notification.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloPolishedNotificationDemo from './cult-ui/examples/halo-notification.vue'
</script>

<template>
  <HaloPolishedNotificationDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloPolishedNotificationDemo from '~~/src/cult-ui/examples/halo-notification.vue'
</script>

<template>
  <HaloPolishedNotificationDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloPolishedNotification`
- `title: string` (required)
- `translucent?: boolean`
- `politeness?: "status" | "alert"`
- `rimVariant?: RimVariant`
- `closeButton?: boolean`
- `slideFrom?: "top" | "bottom"`
- `description?: string`
- `messageKey?: string`
- `toastId?: string | number`
- `@dismiss (...args: any[]) => void`
- `#icon`
- `#default`

### `HaloPolishedToastSurface`
- `title: string` (required)
- `translucent?: boolean`
- `politeness?: "status" | "alert"`
- `rimVariant?: RimVariant`
- `closeButton?: boolean`
- `slideFrom?: "top" | "bottom"`
- `description?: string`
- `messageKey?: string`
- `toastId?: string | number`
- `@dismiss (...args: any[]) => void`
- `#icon`
- `#default`

### `HaloNotification`
- `title: string` (required)
- `translucent?: boolean`
- `politeness?: "status" | "alert"`
- `rimVariant?: RimVariant`
- `closeButton?: boolean`
- `slideFrom?: "top" | "bottom"`
- `description?: string`
- `messageKey?: string`
- `toastId?: string | number`
- `@dismiss (...args: any[]) => void`
- `#icon`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HaloPolishedNotification } from './cult-ui/items/halo-notification'
import { ref } from 'vue'
const shown = ref(true)
</script>
<template>
  <HaloPolishedNotification
    v-if="shown"
    title="Update available"
    description="The latest version is ready to install."
    @dismiss="shown = false"
  />
  <button v-else type="button" class="cu-action" @click="shown = true">Show notification</button>
</template>
```

## Component source · `halo-notification.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { type Slot, type SlotsType, h, defineComponent, getCurrentInstance, type PropType } from 'vue'
import { X, CircleCheck, TriangleAlert, Sparkles } from '@lucide/vue'
import { HaloCard } from './halo-card'
export type RimVariant = 'default' | 'success' | 'destructive'
export const noticeProps = {
  title: { type: String, required: true as const },
  description: String,
  messageKey: String,
  politeness: { type: String as PropType<'status' | 'alert'>, default: 'status' },
  rimVariant: { type: String as PropType<RimVariant>, default: 'default' },
  translucent: { type: Boolean, default: true },
  closeButton: { type: Boolean, default: undefined },
  slideFrom: { type: String as PropType<'top' | 'bottom'>, default: 'bottom' },
  toastId: [String, Number],
}
function line(text: string, desc = false) {
  const letters = Array.from(text)
  return h(desc ? 'p' : 'strong', { class: 'cu-notice-line' }, [
    h('span', { class: 'cu-sr-only' }, text),
    h(
      'span',
      { 'aria-hidden': true },
      letters.map((char, i) =>
        h(
          'span',
          { style: { animationDelay: Math.min(i, 55) * 0.008 + (desc ? 0.085 : 0) + 's' } },
          char,
        ),
      ),
    ),
  ])
}
export function createNotice(
  name: string,
  animated: boolean,
  dismissById?: (id: string | number) => void,
) {
  return defineComponent({
    name,
    slots: Object as SlotsType<{ icon?: Slot; default?: Slot }>,
    props: noticeProps,
    emits: ['dismiss'],
    setup(p, { slots, emit }) {
      const vm = getCurrentInstance()
      function dismiss() {
        if (p.toastId != null && !vm?.vnode.props?.onDismiss) dismissById?.(p.toastId)
        emit('dismiss', p.toastId)
      }
      return () =>
        h(
          HaloCard,
          {
            class: ['cu-notice', { 'cu-notice-slide': animated }],
            role: p.politeness,
            'aria-atomic': true,
            'data-toast-id': p.toastId,
            'data-rim': p.rimVariant,
            'data-from': p.slideFrom,
            translucent: p.translucent,
            padding: 'sm',
          },
          {
            default: () => [
              h(
                'span',
                { class: 'cu-notice-icon' },
                slots.icon?.() ??
                  h(
                    p.rimVariant === 'success'
                      ? CircleCheck
                      : p.rimVariant === 'destructive'
                        ? TriangleAlert
                        : Sparkles,
                    { size: 17 },
                  ),
              ),
              h('div', { class: 'cu-notice-text', key: p.messageKey ?? p.title + p.description }, [
                line(p.title),
                p.description ? line(p.description, true) : null,
                slots.default?.(),
              ]),
              (p.closeButton ?? !!vm?.vnode.props?.onDismiss)
                ? h(
                    'button',
                    { class: 'cu-icon-btn', type: 'button', 'aria-label': 'Dismiss', onClick: dismiss },
                    [h(X, { size: 15 })],
                  )
                : null,
            ],
          },
        )
    },
  })
}
export const HaloPolishedToastSurface = createNotice('HaloPolishedToastSurface', false)
export const HaloPolishedNotification = createNotice('HaloPolishedNotification', true)
export const HaloNotification = HaloPolishedNotification
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
