# Border Beam Button · Cult UI Vue

点击生成按钮，切换沿边框移动的光束配色。

只需要组件时安装 border-beam-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（border-beam-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/border-beam-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/border-beam-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/border-beam-button`

### 可选的 shadcn-vue 版本

复用宿主项目控件。需要 Tailwind CSS v4。遇到覆盖提示时保留已有定制。

`button`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-button-shadcn.json
```

`src/cult-ui/shadcn/BorderBeamButtonShadcn.vue`

```ts
import BorderBeamButtonShadcn from './cult-ui/shadcn/BorderBeamButtonShadcn.vue'
```

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/border-beam-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `border-beam-button.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
