# Shadow Card · Cult UI Vue

在设计归档封面上叠加像素渐变、光晕与竖排文字。

只需要组件时安装 shadow-card.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（shadow-card-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/shadow-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/shadow-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/shadow-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shadow-card.json
```

`src/cult-ui/items/shadow-card.ts`

Vite · `src/App.vue`

```ts
import { ShadowCard } from './cult-ui/items/shadow-card'
```

```vue
<script setup lang="ts">
import { ShadowCard, ShadowCardBackdrop, ShadowCardGlow, ShadowCardPixelGradient, ShadowCardVerticalText, ShadowCardFooter, ShadowCardBevel } from './cult-ui/items/shadow-card'
</script>
<template>
  <ShadowCard style="width: 224px; height: 288px">
    <ShadowCardBackdrop><ShadowCardPixelGradient /></ShadowCardBackdrop>
    <ShadowCardGlow />
    <ShadowCardVerticalText>Gradient studies</ShadowCardVerticalText>
    <div
      style="
        position: relative;
        padding: 20px;
        font-size: 62px;
        letter-spacing: -0.09em;
        font-weight: 600;
        line-height: 1;
      "
    >
      06
    </div>
    <ShadowCardFooter>DESIGN ARCHIVE · 24</ShadowCardFooter><ShadowCardBevel />
  </ShadowCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { ShadowCard } from '~~/src/cult-ui/items/shadow-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/shadow-card`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { ShadowCard } from 'cult-ui-vue/shadow-card'
import 'cult-ui-vue/styles/shadow-card.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/shadow-card.css'
import { ShadowCard, ShadowCardBackdrop, ShadowCardGlow, ShadowCardPixelGradient, ShadowCardVerticalText, ShadowCardFooter, ShadowCardBevel } from 'cult-ui-vue/shadow-card'
</script>
<template>
  <ShadowCard style="width: 224px; height: 288px">
    <ShadowCardBackdrop><ShadowCardPixelGradient /></ShadowCardBackdrop>
    <ShadowCardGlow />
    <ShadowCardVerticalText>Gradient studies</ShadowCardVerticalText>
    <div
      style="
        position: relative;
        padding: 20px;
        font-size: 62px;
        letter-spacing: -0.09em;
        font-weight: 600;
        line-height: 1;
      "
    >
      06
    </div>
    <ShadowCardFooter>DESIGN ARCHIVE · 24</ShadowCardFooter><ShadowCardBevel />
  </ShadowCard>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/shadow-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./shadow-card-demo.json
```

`src/cult-ui/examples/shadow-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import ShadowCardDemo from './cult-ui/examples/shadow-card.vue'
</script>

<template>
  <ShadowCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import ShadowCardDemo from '~~/src/cult-ui/examples/shadow-card.vue'
</script>

<template>
  <ShadowCardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `ShadowCard`
- `asChild?: boolean`

### `ShadowCardBackdrop`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShadowCardBevel`
- `barClassName?: string`

### `ShadowCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShadowCardGlow`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ShadowCardPixelGradient`
- `colors?: string[][]`

### `ShadowCardVerticalText`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { ShadowCard, ShadowCardBackdrop, ShadowCardGlow, ShadowCardPixelGradient, ShadowCardVerticalText, ShadowCardFooter, ShadowCardBevel } from './cult-ui/items/shadow-card'
</script>
<template>
  <ShadowCard style="width: 224px; height: 288px">
    <ShadowCardBackdrop><ShadowCardPixelGradient /></ShadowCardBackdrop>
    <ShadowCardGlow />
    <ShadowCardVerticalText>Gradient studies</ShadowCardVerticalText>
    <div
      style="
        position: relative;
        padding: 20px;
        font-size: 62px;
        letter-spacing: -0.09em;
        font-weight: 600;
        line-height: 1;
      "
    >
      06
    </div>
    <ShadowCardFooter>DESIGN ARCHIVE · 24</ShadowCardFooter><ShadowCardBevel />
  </ShadowCard>
</template>
```

## 组件源码 · `shadow-card.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { defineComponent, h, type PropType } from 'vue'
import { Primitive } from 'reka-ui'
import { part } from '../shared/primitive'
import { DEFAULT_SHADOW_CARD_PIXEL_COLORS } from '../shared/shadow-colors'
export const ShadowCard = defineComponent({
  name: 'ShadowCard',
  props: { asChild: Boolean },
  setup(p, { slots }) {
    return () => h(Primitive, { asChild: p.asChild, as: 'div', class: 'cu-shadow-card' }, slots)
  },
})
export const ShadowCardBackdrop = part('ShadowCardBackdrop', 'div', 'cu-shadow-backdrop')
export const ShadowCardGlow = part('ShadowCardGlow', 'div', 'cu-shadow-glow')
export const ShadowCardVerticalText = part('ShadowCardVerticalText', 'div', 'cu-shadow-text')
export const ShadowCardFooter = part('ShadowCardFooter', 'div', 'cu-shadow-footer')
export const ShadowCardBevel = defineComponent({
  name: 'ShadowCardBevel',
  props: { barClassName: String },
  setup(p) {
    return () =>
      h('div', { class: 'cu-shadow-bevel', 'aria-hidden': true }, [
        h('div', { class: p.barClassName }),
        h('div', { class: p.barClassName }),
      ])
  },
})
export const ShadowCardPixelGradient = defineComponent({
  name: 'ShadowCardPixelGradient',
  props: { colors: Array as PropType<string[][]> },
  setup(p) {
    return () =>
      h(
        'div',
        { class: 'cu-shadow-pixels', 'aria-hidden': true },
        (p.colors ?? DEFAULT_SHADOW_CARD_PIXEL_COLORS).map((row) =>
          h(
            'div',
            row.map((color) => h('span', { style: { backgroundColor: color } })),
          ),
        ),
      )
  },
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
