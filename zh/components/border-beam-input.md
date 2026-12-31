# Border Beam Input · Cult UI Vue

对比带流光边框的邮箱输入框和圆角搜索框，试用内置清空按钮。

只需要组件时安装 border-beam-input.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（border-beam-input-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/border-beam-input/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-input.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-input-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/border-beam-input`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-input-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `border-beam-input.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
