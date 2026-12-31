# Halo Toast · Cult UI Vue

连续触发成功与错误消息，查看右下角的提示如何排队和自动消失。

只需要组件时安装 halo-toast.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-toast-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-toast/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-toast.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-toast-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-toast`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-toast-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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
- `title: string`（必填）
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
- `title: string`（必填）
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

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `halo-toast.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
