# Hero Liquid Metal · Cult UI Vue

给标志添加流动的金属反光，查看无 WebGL 环境下的静态效果。

只需要组件时安装 hero-liquid-metal.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（hero-liquid-metal-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/hero-liquid-metal/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/hero-liquid-metal.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/hero-liquid-metal-demo.json)

## 安装与依赖

在 Vite 中安装这份源码时，请把 jsx() 加入 vite.config.ts 的 plugins，保留已有配置。

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-liquid-metal.json
```

`src/cult-ui/items/hero-liquid-metal.ts`

Vite · `src/App.vue`

```ts
import { HeroLiquidMetal } from './cult-ui/items/hero-liquid-metal'
```

```vue
<script setup lang="ts">
import { HeroLiquidMetal } from './cult-ui/items/hero-liquid-metal'
</script>
<template>
  <HeroLiquidMetal
    title="Liquid identity."
    subtitle="Real reflections."
    description="A metallic light study for the web. Change the tint and the shape, or bring your own transparent logo."
    color-tint="#63ae98"
    :distortion="0.34"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/merging-bubbles', target: '_self' }"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HeroLiquidMetal } from '~~/src/cult-ui/items/hero-liquid-metal'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/hero-liquid-metal`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HeroLiquidMetal } from 'cult-ui-vue/hero-liquid-metal'
import 'cult-ui-vue/styles/hero-liquid-metal.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/hero-liquid-metal.css'
import { HeroLiquidMetal } from 'cult-ui-vue/hero-liquid-metal'
</script>
<template>
  <HeroLiquidMetal
    title="Liquid identity."
    subtitle="Real reflections."
    description="A metallic light study for the web. Change the tint and the shape, or bring your own transparent logo."
    color-tint="#63ae98"
    :distortion="0.34"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/merging-bubbles', target: '_self' }"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-liquid-metal-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./hero-liquid-metal-demo.json
```

`src/cult-ui/examples/hero-liquid-metal.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HeroLiquidMetalDemo from './cult-ui/examples/hero-liquid-metal.vue'
</script>

<template>
  <HeroLiquidMetalDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HeroLiquidMetalDemo from '~~/src/cult-ui/examples/hero-liquid-metal.vue'
</script>

<template>
  <HeroLiquidMetalDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HeroLiquidMetal`
- `containerClassName?: string`
- `contentClassName?: string`
- `headingWrapClassName?: string`
- `descriptionWrapClassName?: string`
- `ctaWrapClassName?: string`
- `badgesWrapClassName?: string`
- `visualClassName?: string`
- `mobileVisualClassName?: string`
- `srTitle?: string`
- `title?: VNodeChild`
- `subtitle?: VNodeChild`
- `headingClassName?: string`
- `description?: VNodeChild`
- `descriptionClassName?: string`
- `showCta?: boolean`
- `ctaProps?: Partial<HeroCTAProps>`
- `renderCta?: ((cta: VNode) => VNodeChild)`
- `showBadges?: boolean`
- `techStack?: HeroTechItem[]`
- `renderBadge?: ((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `colors?: string[]`
- `colorBack?: string`
- `angle1?: number`
- `angle2?: number`
- `length?: number`
- `edges?: boolean`
- `blur?: number`
- `fadeIn?: number`
- `fadeOut?: number`
- `density?: number`
- `gradient?: number`
- `fit?: "none" | "contain" | "cover"`
- `scale?: number`
- `rotation?: number`
- `originX?: number`
- `originY?: number`
- `offsetX?: number`
- `offsetY?: number`
- `worldWidth?: number`
- `worldHeight?: number`
- `speed?: number`
- `frame?: number`
- `size?: number`
- `type?: "random" | "2x2" | "4x4" | "8x8"`
- `colorFront?: string`
- `image?: ((string | HTMLImageElement) & (string | HTMLImageElement | undefined))`
- `contour?: number`
- `angle?: number`
- `noise?: number`
- `innerGlow?: number`
- `outerGlow?: number`
- `colorTint?: string`
- `repetition?: number`
- `shiftRed?: number`
- `shiftBlue?: number`
- `softness?: number`
- `distortion?: number`
- `radius?: number`
- `focalDistance?: number`
- `focalAngle?: number`
- `falloff?: number`
- `mixing?: number`
- `distortionShift?: number`
- `distortionFreq?: number`
- `grainMixer?: number`
- `grainOverlay?: number`
- `shape?: "none" | "circle" | "simplex" | "warp" | "dots" | "wave" | "ripple" | "swirl" | "sphere" | "daisy" | "diamond" | "metaballs"`
- `width?: string | number`
- `height?: string | number`
- `maxPixelCount?: number`
- `minPixelRatio?: number`
- `#title`
- `#subtitle`
- `#description`
- `#cta { cta, options }`
- `#badge { tech, index, badge }`
- `#default`
- `#visual { options }`
- `#mobileVisual { options }`

### `HeroLiquidMetalRoot`
- `srTitle?: string`
- `title?: VNodeChild`
- `subtitle?: VNodeChild`
- `headingClassName?: string`
- `description?: VNodeChild`
- `descriptionClassName?: string`
- `showCta?: boolean`
- `ctaProps?: Partial<HeroCTAProps>`
- `renderCta?: ((cta: VNode) => VNodeChild)`
- `showBadges?: boolean`
- `techStack?: HeroTechItem[]`
- `renderBadge?: ((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `colors?: string[]`
- `colorBack?: string`
- `angle1?: number`
- `angle2?: number`
- `length?: number`
- `edges?: boolean`
- `blur?: number`
- `fadeIn?: number`
- `fadeOut?: number`
- `density?: number`
- `gradient?: number`
- `fit?: "none" | "contain" | "cover"`
- `scale?: number`
- `rotation?: number`
- `originX?: number`
- `originY?: number`
- `offsetX?: number`
- `offsetY?: number`
- `worldWidth?: number`
- `worldHeight?: number`
- `speed?: number`
- `frame?: number`
- `size?: number`
- `type?: "random" | "2x2" | "4x4" | "8x8"`
- `colorFront?: string`
- `image?: ((string | HTMLImageElement) & (string | HTMLImageElement | undefined))`
- `contour?: number`
- `angle?: number`
- `noise?: number`
- `innerGlow?: number`
- `outerGlow?: number`
- `colorTint?: string`
- `repetition?: number`
- `shiftRed?: number`
- `shiftBlue?: number`
- `softness?: number`
- `distortion?: number`
- `radius?: number`
- `focalDistance?: number`
- `focalAngle?: number`
- `falloff?: number`
- `mixing?: number`
- `distortionShift?: number`
- `distortionFreq?: number`
- `grainMixer?: number`
- `grainOverlay?: number`
- `shape?: "none" | "circle" | "simplex" | "warp" | "dots" | "wave" | "ripple" | "swirl" | "sphere" | "daisy" | "diamond" | "metaballs"`
- `width?: string | number`
- `height?: string | number`
- `maxPixelCount?: number`
- `minPixelRatio?: number`
- `#default { mergedDesktopShaderProps, mergedMobileShaderProps, mergedCtaProps, srTitle, title, subtitle, headingClassName, description, descriptionClassName, showCta, ctaProps, renderCta, showBadges, techStack, renderBadge, desktopShaderProps, desktopClassName, mobileShaderProps, colors, colorBack, angle1, angle2, length, edges, blur, fadeIn, fadeOut, density, gradient, fit, scale, rotation, originX, originY, offsetX, offsetY, worldWidth, worldHeight, speed, frame, size, type, colorFront, image, contour, angle, noise, innerGlow, outerGlow, colorTint, repetition, shiftRed, shiftBlue, softness, distortion, radius, focalDistance, focalAngle, falloff, mixing, distortionShift, distortionFreq, grainMixer, grainOverlay, shape, width, height, maxPixelCount, minPixelRatio }`

### `HeroLiquidMetalContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroLiquidMetalContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroLiquidMetalHeading`
- `title?: VNodeChild`
- `subtitle?: VNodeChild`
- `headingClassName?: string`
- `#default`
- `#title`
- `#subtitle`

### `HeroLiquidMetalDescription`
- `description?: VNodeChild`
- `descriptionClassName?: string`
- `#default`

### `HeroLiquidMetalActions`
- `showCta?: boolean`
- `ctaProps?: Partial<HeroCTAProps>`
- `renderCta?: ((cta: VNode) => VNodeChild)`
- `#default { cta, options }`

### `HeroLiquidMetalCTA`
- `label?: VNodeChild`
- `href?: string`
- `target?: string`
- `rel?: string`
- `className?: string`
- `buttonClassName?: string`
- `@click (e: MouseEvent) => void`
- `#default`

### `HeroLiquidMetalBadges`
- `showBadges?: boolean`
- `techStack?: HeroTechItem[]`
- `renderBadge?: ((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)`
- `#default { tech, index, badge }`

### `HeroLiquidMetalVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

### `HeroLiquidMetalMobileVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HeroLiquidMetal } from './cult-ui/items/hero-liquid-metal'
</script>
<template>
  <HeroLiquidMetal
    title="Liquid identity."
    subtitle="Real reflections."
    description="A metallic light study for the web. Change the tint and the shape, or bring your own transparent logo."
    color-tint="#63ae98"
    :distortion="0.34"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/merging-bubbles', target: '_self' }"
  />
</template>
```

## 组件源码 · `hero-liquid-metal.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import {
  liquidMetalFragmentShader,
  toProcessedLiquidMetal,
  LiquidMetalShapes,
  type LiquidMetalShape,
} from '@paper-design/shaders'
import { sizing, shaderColor } from '../shared/shader'
import { createShaderHero } from '../shared/create-shader-hero'
import mark from '../assets/mint-fold.svg'
import maskUrl from '../assets/liquid-metal-mask.png'
export { AISDKIcon, NextjsIcon } from '../shared/hero-icons'
export type {
  HeroTechItem as HeroLiquidMetalTechItem,
  HeroCTAProps as HeroLiquidMetalCTAProps,
  HeroRootProps as HeroLiquidMetalRootProps,
  HeroHeadingProps as HeroLiquidMetalHeadingProps,
  HeroDescriptionProps as HeroLiquidMetalDescriptionProps,
  HeroActionsProps as HeroLiquidMetalActionsProps,
  HeroBadgesProps as HeroLiquidMetalBadgesProps,
  HeroVisualProps as HeroLiquidMetalVisualProps,
  HeroMobileVisualProps as HeroLiquidMetalMobileVisualProps,
  ShaderHeroProps as HeroLiquidMetalProps,
} from '../shared/create-shader-hero'
export type { HeroShaderParams as HeroLiquidMetalShaderOverrides } from '../shared/hero-shader'
export const {
  Hero: HeroLiquidMetal,
  useHero: useHeroLiquidMetal,
  Root: HeroLiquidMetalRoot,
  Container: HeroLiquidMetalContainer,
  Content: HeroLiquidMetalContent,
  Heading: HeroLiquidMetalHeading,
  Description: HeroLiquidMetalDescription,
  Actions: HeroLiquidMetalActions,
  CTA: HeroLiquidMetalCTA,
  Badges: HeroLiquidMetalBadges,
  Visual: HeroLiquidMetalVisual,
  MobileVisual: HeroLiquidMetalMobileVisual,
} = /* @__PURE__ */ createShaderHero({
  name: 'HeroLiquidMetal',
  slug: 'hero-liquid-metal',
  desktop: {
    width: 1280,
    height: 720,
    image: mark,
    colorBack: '#ffffff00',
    colorTint: '#539d88',
    shape: undefined,
    repetition: 3,
    softness: 0.8,
    shiftRed: 0.12,
    shiftBlue: -0.12,
    distortion: 0.4,
    contour: 0.4,
    angle: 0,
    speed: 0.58,
    scale: 0.93,
    fit: 'contain',
  },
  mobile: {
    image: mark,
    colorBack: '#ffffff00',
    colorTint: '#539d88',
    shape: undefined,
    repetition: 3,
    softness: 0.8,
    shiftRed: 0.12,
    shiftBlue: -0.12,
    distortion: 0.4,
    contour: 0.4,
    angle: 0,
    speed: 0.58,
    scale: 0.88,
    fit: 'contain',
    style: { height: '100%', width: '100%' },
  },
  fragment: liquidMetalFragmentShader,
  maskUrl,
  fallback: 'conic-gradient(from 223deg,#244752,#f6f9ff,#3a6168,#c5d9dd,#539d88,#f6f9ff,#244752)',
  process: async (url) => (await toProcessedLiquidMetal(url)).pngBlob,
  uniforms: (p, mask) => ({
    ...sizing(p),
    u_colorBack: shaderColor(p.colorBack ?? '#ffffff00'),
    u_colorTint: shaderColor(p.colorTint ?? '#539d88'),
    u_image: mask,
    u_isImage: !!mask,
    u_repetition: p.repetition ?? 6,
    u_shiftRed: p.shiftRed ?? 1,
    u_shiftBlue: p.shiftBlue ?? -1,
    u_contour: p.contour ?? 0.4,
    u_softness: p.softness ?? 0.8,
    u_distortion: p.distortion ?? 0.4,
    u_angle: p.angle ?? 0,
    u_shape: LiquidMetalShapes[p.shape as LiquidMetalShape] ?? LiquidMetalShapes.none,
  }),
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
