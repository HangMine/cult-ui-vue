# Halo Notification · Cult UI Vue

关闭版本更新通知，再通过按钮把它调回来。

只需要组件时安装 halo-notification.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-notification-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-notification/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-notification.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-notification-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-notification`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-notification-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HaloPolishedNotification`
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

### `HaloPolishedToastSurface`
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

### `HaloNotification`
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

## 组件源码 · `halo-notification.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
