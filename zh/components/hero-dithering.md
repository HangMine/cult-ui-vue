# Hero Dithering · Cult UI Vue

将标题与抖动波纹并排展示，观察连续的波形如何变成运动的像素。

只需要组件时安装 hero-dithering.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（hero-dithering-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/hero-dithering/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/hero-dithering.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/hero-dithering-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-dithering.json
```

`src/cult-ui/items/hero-dithering.ts`

Vite · `src/App.vue`

```ts
import { HeroDithering } from './cult-ui/items/hero-dithering'
```

```vue
<script setup lang="ts">
import { HeroDithering } from './cult-ui/items/hero-dithering'
</script>
<template>
  <HeroDithering
    title="Pixel signals."
    subtitle="Small details."
    description="Turn a quiet surface into a field of moving pixels. Tune the pattern, scale and color for your next Vue project."
    :desktop-shader-props="{ colorFront: '#36c9ff', shape: 'swirl' }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/dither-image', target: '_self' }"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HeroDithering } from '~~/src/cult-ui/items/hero-dithering'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/hero-dithering`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HeroDithering } from 'cult-ui-vue/hero-dithering'
import 'cult-ui-vue/styles/hero-dithering.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/hero-dithering.css'
import { HeroDithering } from 'cult-ui-vue/hero-dithering'
</script>
<template>
  <HeroDithering
    title="Pixel signals."
    subtitle="Small details."
    description="Turn a quiet surface into a field of moving pixels. Tune the pattern, scale and color for your next Vue project."
    :desktop-shader-props="{ colorFront: '#36c9ff', shape: 'swirl' }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/dither-image', target: '_self' }"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-dithering-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./hero-dithering-demo.json
```

`src/cult-ui/examples/hero-dithering.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HeroDitheringDemo from './cult-ui/examples/hero-dithering.vue'
</script>

<template>
  <HeroDitheringDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HeroDitheringDemo from '~~/src/cult-ui/examples/hero-dithering.vue'
</script>

<template>
  <HeroDitheringDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HeroDithering`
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

### `HeroDitheringRoot`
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

### `HeroDitheringContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroDitheringContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroDitheringHeading`
- `title?: VNodeChild`
- `subtitle?: VNodeChild`
- `headingClassName?: string`
- `#default`
- `#title`
- `#subtitle`

### `HeroDitheringDescription`
- `description?: VNodeChild`
- `descriptionClassName?: string`
- `#default`

### `HeroDitheringActions`
- `showCta?: boolean`
- `ctaProps?: Partial<HeroCTAProps>`
- `renderCta?: ((cta: VNode) => VNodeChild)`
- `#default { cta, options }`

### `HeroDitheringCTA`
- `label?: VNodeChild`
- `href?: string`
- `target?: string`
- `rel?: string`
- `className?: string`
- `buttonClassName?: string`
- `@click (e: MouseEvent) => void`
- `#default`

### `HeroDitheringBadges`
- `showBadges?: boolean`
- `techStack?: HeroTechItem[]`
- `renderBadge?: ((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)`
- `#default { tech, index, badge }`

### `HeroDitheringVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

### `HeroDitheringMobileVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HeroDithering } from './cult-ui/items/hero-dithering'
</script>
<template>
  <HeroDithering
    title="Pixel signals."
    subtitle="Small details."
    description="Turn a quiet surface into a field of moving pixels. Tune the pattern, scale and color for your next Vue project."
    :desktop-shader-props="{ colorFront: '#36c9ff', shape: 'swirl' }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/dither-image', target: '_self' }"
  />
</template>
```

## 组件源码 · `hero-dithering.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import {
  ditheringFragmentShader,
  DitheringShapes,
  DitheringTypes,
  type DitheringShape,
} from '@paper-design/shaders'
import { sizing, shaderColor } from '../shared/shader'
import { createShaderHero } from '../shared/create-shader-hero'

export { AISDKIcon, NextjsIcon } from '../shared/hero-icons'
export type {
  HeroTechItem as HeroDitheringTechItem,
  HeroCTAProps as HeroDitheringCTAProps,
  HeroRootProps as HeroDitheringRootProps,
  HeroHeadingProps as HeroDitheringHeadingProps,
  HeroDescriptionProps as HeroDitheringDescriptionProps,
  HeroActionsProps as HeroDitheringActionsProps,
  HeroBadgesProps as HeroDitheringBadgesProps,
  HeroVisualProps as HeroDitheringVisualProps,
  HeroMobileVisualProps as HeroDitheringMobileVisualProps,
  ShaderHeroProps as HeroDitheringProps,
} from '../shared/create-shader-hero'

export const {
  Hero: HeroDithering,
  useHero: useHeroDithering,
  Root: HeroDitheringRoot,
  Container: HeroDitheringContainer,
  Content: HeroDitheringContent,
  Heading: HeroDitheringHeading,
  Description: HeroDitheringDescription,
  Actions: HeroDitheringActions,
  CTA: HeroDitheringCTA,
  Badges: HeroDitheringBadges,
  Visual: HeroDitheringVisual,
  MobileVisual: HeroDitheringMobileVisual,
} = /* @__PURE__ */ createShaderHero({
  name: 'HeroDithering',
  slug: 'hero-dithering',
  desktop: {
    width: 1280,
    height: 720,
    colorBack: '#000000',
    colorFront: '#00b3ff',
    shape: 'swirl',
    type: '4x4',
    size: 2,
    speed: 1,
    scale: 0.6,
  },
  mobile: {
    colorBack: '#00000000',
    colorFront: '#00b3ff',
    shape: 'swirl',
    size: 2,
    speed: 0.85,
    scale: 0.52,
    type: '4x4',
    style: { height: '100%', width: '100%' },
  },
  fragment: ditheringFragmentShader,
  fallback: 'repeating-radial-gradient(circle at 40% 68%,#0ac4ff 0 2px,#081924 2px 6px)',

  uniforms: (p) => ({
    ...sizing(p),
    u_colorBack: shaderColor(p.colorBack ?? '#ffffff00'),
    u_colorFront: shaderColor(p.colorFront ?? '#00b3ff'),
    u_shape: DitheringShapes[p.shape as DitheringShape] ?? DitheringShapes.swirl,
    u_type: DitheringTypes[p.type ?? '4x4'],
    u_pxSize: p.size ?? 2,
  }),
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
