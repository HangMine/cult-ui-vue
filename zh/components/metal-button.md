# Metal Button · Cult UI Vue

切换不同金属材质，观察按钮边缘流动的反光。

只需要组件时安装 metal-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（metal-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/metal-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/metal-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/metal-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/metal-button.json
```

`src/cult-ui/items/metal-button.ts`

Vite · `src/App.vue`

```ts
import { MetalButton } from './cult-ui/items/metal-button'
```

```vue
<script setup lang="ts">
import { MetalButton } from './cult-ui/items/metal-button'
</script>

<template>
  <MetalButton>Publish</MetalButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MetalButton } from '~~/src/cult-ui/items/metal-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/metal-button`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MetalButton } from 'cult-ui-vue/metal-button'
import 'cult-ui-vue/styles/metal-button.css'
```

```vue
<script setup lang="ts">
import { MetalButton } from 'cult-ui-vue/metal-button'
import 'cult-ui-vue/styles/metal-button.css'
</script>

<template>
  <MetalButton>Publish</MetalButton>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/metal-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./metal-button-demo.json
```

`src/cult-ui/examples/metal-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MetalButtonDemo from './cult-ui/examples/metal-button.vue'
</script>

<template>
  <MetalButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MetalButtonDemo from '~~/src/cult-ui/examples/metal-button.vue'
</script>

<template>
  <MetalButtonDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MetalButton`
- `paused?: boolean`
- `asChild?: boolean`
- `preset?: "gold" | "silver" | "chromatic"`
- `theme?: "dark" | "light" | "auto"`
- `strength?: number`
- `disableGlow?: boolean`
- `metalVariant?: "button" | "circle"`
- `normalizeHostStyles?: boolean`
- `size?: string`
- `scale?: number`
- `variant?: string`
- `borderRadius?: string | number`
- `metalFxStyle?: CSSProperties`
- `metalFxClassName?: string`
- `ringCssPx?: number`
- `shaderScale?: number`
- `reflectionTargets?: Target[]`

### `MetalIconButton`
- `paused?: boolean`
- `asChild?: boolean`
- `preset?: "gold" | "silver" | "chromatic"`
- `theme?: "dark" | "light" | "auto"`
- `strength?: number`
- `disableGlow?: boolean`
- `metalVariant?: "button" | "circle"`
- `normalizeHostStyles?: boolean`
- `size?: string`
- `scale?: number`
- `variant?: string`
- `borderRadius?: string | number`
- `metalFxStyle?: CSSProperties`
- `metalFxClassName?: string`
- `ringCssPx?: number`
- `shaderScale?: number`
- `reflectionTargets?: Target[]`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { MetalButton, MetalIconButton } from './cult-ui/items/metal-button'
import { ref, useTemplateRef } from 'vue'
import { WandSparkles, Pause, Play } from '@lucide/vue'
const controls = useTemplateRef<HTMLDivElement>('controls')
const finishes = ['chromatic', 'silver', 'gold'] as const
const preset = ref<(typeof finishes)[number]>('chromatic'),
  paused = ref(false)
const cycle = () => {
  preset.value = finishes[finishes.indexOf(preset.value) + 1] ?? finishes[0]
}
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 17px">
    <div class="cu-inline">
      <MetalButton
        :ring-css-px="2"
        :reflection-targets="[controls]"
        :preset="preset"
        :paused="paused"
        @click="cycle"
        ><WandSparkles :size="16" />Change finish</MetalButton
      >
      <MetalIconButton
        preset="silver"
        :paused="paused"
        :aria-label="paused ? 'Play' : 'Pause'"
        @click="paused = !paused"
        ><Play v-if="paused" :size="14" /><Pause v-else :size="14"
      /></MetalIconButton>
    </div>
    <div class="cu-inline" ref="controls" style="border-radius: 12px">
      <button
        class="cu-action cu-subtle"
        v-for="p in finishes"
        :key="p"
        @click="preset = p"
        :aria-pressed="preset === p"
        :style="{ fontSize: '12px', opacity: p === preset ? 1 : 0.65 }"
      >
        {{ p }}
      </button>
    </div>
  </div>
</template>
```

## 组件源码 · `metal-button.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import {
  defineComponent,
  h,
  mergeProps,
  ref,
  watch,
  computed,
  onBeforeUnmount,
  type PropType,
  type CSSProperties,
  type Ref,
} from 'vue'
import { useElementSize } from '@vueuse/core'
import { Primitive } from 'reka-ui'
import { useEffectTheme } from '../shared/effect-theme'
import { useReducedMotion, useVisible } from '../shared/motion'
import type { mountMetal, MetalState } from '../shared/metal/runtime'

type TargetNode = Element | { $el: unknown } | null
type Target = string | TargetNode | Readonly<Ref<TargetNode>> | { current: TargetNode }
function resolveTarget(value: Target) {
  let target: TargetNode
  if (typeof value === 'string') {
    try {
      target = document.querySelector(value)
    } catch {
      return null
    }
  } else if (value instanceof Element || (value && '$el' in value)) target = value
  else if (value && 'current' in value) target = value.current
  else target = value?.value ?? null
  if (target && '$el' in target) return target.$el instanceof HTMLElement ? target.$el : null
  return target instanceof HTMLElement ? target : null
}
const positive = (n: number | undefined, base: number) => (n && Number.isFinite(n) && n > 0 ? n : base)

function metal(icon: boolean) {
  return withNativeAttrs(
    'button',
    defineComponent({
      name: icon ? 'MetalIconButton' : 'MetalButton',
      inheritAttrs: false,
      props: {
        preset: { type: String as PropType<'chromatic' | 'gold' | 'silver'>, default: 'chromatic' },
        paused: Boolean,
        theme: { type: String as PropType<'auto' | 'light' | 'dark'>, default: 'auto' },
        variant: String,
        metalVariant: {
          type: String as PropType<'button' | 'circle'>,
          default: icon ? 'circle' : 'button',
        },
        size: String,
        asChild: Boolean,
        borderRadius: [String, Number],
        disableGlow: Boolean,
        metalFxStyle: Object as PropType<CSSProperties>,
        metalFxClassName: String,
        ringCssPx: Number,
        shaderScale: Number,
        strength: { type: Number, default: 0.9 },
        scale: Number,
        reflectionTargets: Array as PropType<Target[]>,
        normalizeHostStyles: { type: Boolean, default: true },
      },
      setup(p, { attrs, slots }) {
        const root = ref<HTMLElement | null>(null),
          canvas = ref<HTMLCanvasElement | null>(null),
          glow = ref<HTMLElement | null>(null)
        const visible = useVisible(root),
          reduced = useReducedMotion(),
          theme = useEffectTheme(root, () => p.theme)
        const { width, height } = useElementSize(root)
        const ready = ref(false),
          circle = computed(() => p.metalVariant === 'circle')
        const radius = computed(() =>
          typeof p.borderRadius === 'number'
            ? p.borderRadius + 'px'
            : (p.borderRadius ?? (circle.value ? '50%' : '999px')),
        )
        const state = computed<MetalState | null>(() => {
          const el = root.value
          if (!el || !width.value || !height.value) return null
          const w = Math.round(width.value),
            h = Math.round(height.value)
          const scale = positive(p.scale, 1)
          const half = Math.min(w, h) / 2
          const raw = radius.value.endsWith('%')
            ? half
            : parseFloat(getComputedStyle(el).borderTopLeftRadius)
          const targets =
            theme.value === 'dark'
              ? (p.reflectionTargets ?? []).map(resolveTarget).filter((el): el is HTMLElement => !!el)
              : []
          return {
            theme: theme.value,
            preset: p.preset === 'gold' || p.preset === 'silver' ? p.preset : 'chromatic',
            glow: !p.disableGlow,
            circle: circle.value,
            width: w,
            height: h,
            scale,
            radius: circle.value
              ? half
              : Math.max(0, Math.min(Number.isFinite(raw) ? raw : half, half)),
            shaderScale: positive(p.shaderScale, (circle.value ? 1.3 : 1.6) * scale),
            stroke: Math.min(half, positive(p.ringCssPx, (circle.value ? 2 : 1) * scale)),
            strength: Math.min(1, Math.max(0, p.strength)),
            paused: p.paused || reduced.value,
            visible: visible.value,
            targets,
          }
        })
        let runtime: ReturnType<typeof mountMetal> | undefined
        watch(
          state,
          async (value, old, cleanup) => {
            if (!value) {
              runtime?.suspend()
              return
            }
            if (runtime) {
              runtime.update(value)
              return
            }
            if (!value.visible) return
            let live = true
            cleanup(() => {
              live = false
            })
            try {
              const { mountMetal } = await import('../shared/metal/runtime')
              if (!live || !root.value || !canvas.value || !glow.value) return
              runtime = mountMetal(
                root.value,
                canvas.value,
                glow.value,
                () => {
                  ready.value = true
                },
                value,
              )
            } catch {
              ready.value = false
            }
          },
          { flush: 'post' },
        )
        onBeforeUnmount(() => runtime?.dispose())
        function move(e: PointerEvent) {
          if (ready.value || p.paused || reduced.value) return
          const el = e.currentTarget as HTMLElement,
            b = el.getBoundingClientRect()
          const x = (e.clientX - b.left) / b.width,
            y = (e.clientY - b.top) / b.height
          el.style.setProperty('--cu-mx', 100 * x + '%')
          el.style.setProperty('--cu-my', 100 * y + '%')
          el.style.setProperty('--cu-tilt', Math.atan2(y - 0.5, x - 0.5) + 'rad')
        }
        return () => {
          const style = {
            '--cu-beam-radius': radius.value,
            '--mfx-radius': (state.value?.radius ?? 0) + 'px',
            '--mfx-strength': p.strength,
            '--cu-metal-width': positive(p.ringCssPx, 2.6) + 'px',
            '--cu-metal-strength': p.strength,
            '--cu-metal-scale': positive(p.shaderScale ?? p.scale, 1),
            '--cu-metal-state': p.paused || reduced.value ? 'paused' : 'running',
            borderRadius: radius.value,
            ...p.metalFxStyle,
          }
          return h(
            'span',
            {
              ref: root,
              class: ['cu-metal-fx-root', p.metalFxClassName],
              style,
              'data-normalize': p.normalizeHostStyles,
              'data-preset': p.preset,
              'data-metal-renderer': ready.value ? 'webgl' : 'css',
              'data-variant': p.metalVariant,
              'data-surface': p.variant ?? 'default',
              'data-shape': circle.value ? 'circle' : 'pill',
              'data-metal-theme': theme.value,
              'data-paused': p.paused || reduced.value,
            },
            [
              h('canvas', { ref: canvas, class: 'cu-metal-fx-canvas', 'aria-hidden': true }),
              h('span', { class: 'cu-metal-fx-inner', 'aria-hidden': true }),
              h('span', { ref: glow, class: 'cu-metal-glow', 'aria-hidden': true }),
              h('span', { class: 'cu-metal-fx-content' }, [
                h(
                  Primitive,
                  mergeProps(
                    {
                      as: 'button',
                      asChild: p.asChild,
                      type: p.asChild ? undefined : 'button',
                      class: ['cu-press cu-metal cu-chrome-button'],
                      'data-variant': p.variant,
                      'data-size': p.size ?? (icon ? 'icon-sm' : 'default'),
                      'data-preset': p.preset,
                      'data-glow': !p.disableGlow,
                      onPointermove: move,
                    },
                    attrs,
                  ),
                  slots,
                ),
              ]),
            ],
          )
        }
      },
    }),
  )
}
export const MetalButton = metal(false)
export const MetalIconButton = metal(true)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
