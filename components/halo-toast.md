# Halo Toast · Cult UI Vue

Queue success and error messages in the bottom corner and watch them dismiss automatically.

Install halo-toast.json to use the component in your own layout. Choose Include demo (halo-toast-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/halo-toast/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/halo-toast.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/halo-toast-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-toast.json
```

`src/cult-ui/items/halo-toast.ts`

Vite · `src/App.vue`

```ts
import { PolishedToaster } from './cult-ui/items/halo-toast'
```

```vue
<script setup lang="ts">
import { PolishedToaster, showPolishedToast } from './cult-ui/items/halo-toast'
function ready() {
  showPolishedToast({
    title: 'Report exported',
    description: 'Your copy is ready.',
    rimVariant: 'success',
  })
}
function failed() {
  showPolishedToast({
    title: 'Upload interrupted',
    description: 'Try again in a moment.',
    rimVariant: 'destructive',
    politeness: 'alert',
  })
}
</script>
<template>
  <div class="cu-inline">
    <button type="button" class="cu-action" @click="ready">Show toast</button>
    <button type="button" class="cu-action cu-subtle" @click="failed">Error</button>
  </div>
  <PolishedToaster position="bottom-right" :duration="3500" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PolishedToaster } from '~~/src/cult-ui/items/halo-toast'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-toast`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PolishedToaster } from 'cult-ui-vue/halo-toast'
import 'cult-ui-vue/styles/halo-toast.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/halo-toast.css'
import { PolishedToaster, showPolishedToast } from 'cult-ui-vue/halo-toast'
function ready() {
  showPolishedToast({
    title: 'Report exported',
    description: 'Your copy is ready.',
    rimVariant: 'success',
  })
}
function failed() {
  showPolishedToast({
    title: 'Upload interrupted',
    description: 'Try again in a moment.',
    rimVariant: 'destructive',
    politeness: 'alert',
  })
}
</script>
<template>
  <div class="cu-inline">
    <button type="button" class="cu-action" @click="ready">Show toast</button>
    <button type="button" class="cu-action cu-subtle" @click="failed">Error</button>
  </div>
  <PolishedToaster position="bottom-right" :duration="3500" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-toast-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./halo-toast-demo.json
```

`src/cult-ui/examples/halo-toast.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PolishedToasterDemo from './cult-ui/examples/halo-toast.vue'
</script>

<template>
  <PolishedToasterDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PolishedToasterDemo from '~~/src/cult-ui/examples/halo-toast.vue'
</script>

<template>
  <PolishedToasterDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PolishedToaster`
- `duration?: number`
- `position?: "bottom-right" | "bottom-left" | "bottom-center" | "top-right" | "top-left" | "top-center"`
- `gap?: number`
- `closeButton?: boolean`
- `visibleToasts?: number`
- `theme?: string`

### `PolishedToastSurface`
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

### `HaloToast`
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
import { PolishedToaster, showPolishedToast } from './cult-ui/items/halo-toast'
function ready() {
  showPolishedToast({
    title: 'Report exported',
    description: 'Your copy is ready.',
    rimVariant: 'success',
  })
}
function failed() {
  showPolishedToast({
    title: 'Upload interrupted',
    description: 'Try again in a moment.',
    rimVariant: 'destructive',
    politeness: 'alert',
  })
}
</script>
<template>
  <div class="cu-inline">
    <button type="button" class="cu-action" @click="ready">Show toast</button>
    <button type="button" class="cu-action cu-subtle" @click="failed">Error</button>
  </div>
  <PolishedToaster position="bottom-right" :duration="3500" />
</template>
```

## Component source · `halo-toast.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import {
  defineComponent,
  h,
  shallowRef,
  TransitionGroup,
  Teleport,
  onMounted,
  onBeforeUnmount,
  ref,
  type PropType,
} from 'vue'
import { createNotice, type RimVariant } from './halo-notification'
type Id = string | number
export interface PolishedToastOptions {
  title: string
  id?: Id
  description?: string
  messageKey?: string
  politeness?: 'alert' | 'status'
  rimVariant?: RimVariant
  duration?: number
  closeButton?: boolean
  translucent?: boolean
  onDismiss?: (toast: PolishedToastOptions) => void
  onAutoClose?: (toast: PolishedToastOptions) => void
  action?: { label: string; onClick: () => void }
}
type RecordWithId = PolishedToastOptions & { id: Id }
interface Subscription {
  show: (data: RecordWithId) => void
  dismiss: (id?: Id) => void
}
let nextId = 0
const listeners = new Set<Subscription>()
/** Mounted hosts subscribe on the client, avoiding server-side shared queues. */
export function showPolishedToast(options: PolishedToastOptions | string) {
  const data = typeof options === 'string' ? { title: options } : options
  const id = data.id ?? ++nextId
  listeners.forEach((listener) => listener.show({ ...data, id }))
  return id
}
export function dismissPolishedToast(id?: Id) {
  listeners.forEach((listener) => listener.dismiss(id))
}
export const PolishedToastSurface = createNotice('PolishedToastSurface', false, dismissPolishedToast)
export const HaloToast = PolishedToastSurface
export const PolishedToaster = defineComponent({
  name: 'PolishedToaster',
  inheritAttrs: false,
  props: {
    duration: { type: Number, default: 4000 },
    visibleToasts: { type: Number, default: 3 },
    gap: { type: Number, default: 12 },
    position: {
      type: String as PropType<
        'bottom-right' | 'bottom-left' | 'bottom-center' | 'top-right' | 'top-left' | 'top-center'
      >,
      default: 'bottom-right',
    },
    theme: String,
    closeButton: { type: Boolean, default: true },
  },
  setup(p, { attrs }) {
    const items = shallowRef<RecordWithId[]>([]),
      ready = ref(false)
    const timers = new Map<
      Id,
      { start: number; remaining: number; timer?: ReturnType<typeof setTimeout> }
    >()
    function remove(id: Id, auto = false) {
      clearTimeout(timers.get(id)?.timer)
      timers.delete(id)
      const item = items.value.find((t) => t.id === id)
      items.value = items.value.filter((t) => t.id !== id)
      if (item) (auto ? item.onAutoClose : item.onDismiss)?.(item)
    }
    function pause(id: Id) {
      const t = timers.get(id)
      if (!t?.timer) return
      clearTimeout(t.timer)
      t.timer = undefined
      t.remaining = Math.max(0, t.remaining - (Date.now() - t.start))
    }
    function resume(id: Id) {
      const t = timers.get(id)
      if (!t || t.timer || !Number.isFinite(t.remaining)) return
      t.start = Date.now()
      t.timer = setTimeout(() => remove(id, true), t.remaining)
    }
    const subscription: Subscription = {
      show(data) {
        const { id } = data
        clearTimeout(timers.get(id)?.timer)
        items.value = [...items.value.filter((t) => t.id !== id), data]
        while (items.value.length > Math.max(1, p.visibleToasts)) {
          const oldest = items.value[0]
          if (!oldest) break
          remove(oldest.id)
        }
        timers.set(id, { start: Date.now(), remaining: data.duration ?? p.duration })
        resume(id)
      },
      dismiss(id) {
        if (id !== undefined) remove(id)
        else items.value.forEach((item) => remove(item.id))
      },
    }
    onMounted(() => {
      listeners.add(subscription)
      ready.value = true
    })
    onBeforeUnmount(() => {
      listeners.delete(subscription)
      timers.forEach((t) => clearTimeout(t.timer))
      timers.clear()
    })
    return () =>
      !ready.value
        ? null
        : h(Teleport, { to: 'body' }, [
            h(
              'section',
              {
                ...attrs,
                class: ['cu-toaster', attrs.class],
                'data-position': p.position,
                'data-theme': p.theme,
                'aria-label': 'Notifications',
                style: [{ gap: p.gap + 'px' }, attrs.style],
              },
              [
                h(
                  TransitionGroup,
                  { name: 'cu-toast' },
                  {
                    default: () =>
                      items.value.map((t) =>
                        h(
                          PolishedToastSurface,
                          {
                            key: t.id,
                            toastId: t.id,
                            title: t.title,
                            description: t.description,
                            messageKey: t.messageKey,
                            rimVariant: t.rimVariant,
                            politeness: t.politeness,
                            translucent: t.translucent,
                            closeButton: t.closeButton ?? p.closeButton,
                            onDismiss: () => remove(t.id),
                            onPointerenter: () => pause(t.id),
                            onPointerleave: () => resume(t.id),
                            onFocusin: () => pause(t.id),
                            onFocusout: () => resume(t.id),
                          },
                          {
                            default: () =>
                              t.action
                                ? h(
                                    'button',
                                    {
                                      type: 'button',
                                      class: 'cu-action',
                                      onClick: () => {
                                        t.action?.onClick()
                                        remove(t.id)
                                      },
                                    },
                                    t.action.label,
                                  )
                                : null,
                          },
                        ),
                      ),
                  },
                ),
              ],
            ),
          ])
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
