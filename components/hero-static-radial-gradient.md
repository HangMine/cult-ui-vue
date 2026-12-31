# Hero Static Radial Gradient · Cult UI Vue

Blend fine grain into a radial gradient behind a split hero layout.

Install hero-static-radial-gradient.json to use the component in your own layout. Choose Include demo (hero-static-radial-gradient-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/hero-static-radial-gradient/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/hero-static-radial-gradient.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/hero-static-radial-gradient-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-static-radial-gradient.json
```

`src/cult-ui/items/hero-static-radial-gradient.ts`

Vite · `src/App.vue`

```ts
import { HeroStaticRadialGradient } from './cult-ui/items/hero-static-radial-gradient'
```

```vue
<script setup lang="ts">
import { HeroStaticRadialGradient } from './cult-ui/items/hero-static-radial-gradient'
</script>
<template>
  <HeroStaticRadialGradient
    title="Soft gradients."
    subtitle="Fine grain."
    description="Blend a vivid palette with a touch of grain. A static composition for interfaces that need room to breathe."
    :desktop-shader-props="{ grainOverlay: 0.32, radius: 0.9 }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/bg-image-texture', target: '_self' }"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HeroStaticRadialGradient } from '~~/src/cult-ui/items/hero-static-radial-gradient'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/hero-static-radial-gradient`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HeroStaticRadialGradient } from 'cult-ui-vue/hero-static-radial-gradient'
import 'cult-ui-vue/styles/hero-static-radial-gradient.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/hero-static-radial-gradient.css'
import { HeroStaticRadialGradient } from 'cult-ui-vue/hero-static-radial-gradient'
</script>
<template>
  <HeroStaticRadialGradient
    title="Soft gradients."
    subtitle="Fine grain."
    description="Blend a vivid palette with a touch of grain. A static composition for interfaces that need room to breathe."
    :desktop-shader-props="{ grainOverlay: 0.32, radius: 0.9 }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/bg-image-texture', target: '_self' }"
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-static-radial-gradient-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./hero-static-radial-gradient-demo.json
```

`src/cult-ui/examples/hero-static-radial-gradient.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HeroStaticRadialGradientDemo from './cult-ui/examples/hero-static-radial-gradient.vue'
</script>

<template>
  <HeroStaticRadialGradientDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HeroStaticRadialGradientDemo from '~~/src/cult-ui/examples/hero-static-radial-gradient.vue'
</script>

<template>
  <HeroStaticRadialGradientDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HeroStaticRadialGradient`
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

### `HeroStaticRadialGradientRoot`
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

### `HeroStaticRadialGradientContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroStaticRadialGradientContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroStaticRadialGradientHeading`
- `title?: VNodeChild`
- `subtitle?: VNodeChild`
- `headingClassName?: string`
- `#default`
- `#title`
- `#subtitle`

### `HeroStaticRadialGradientDescription`
- `description?: VNodeChild`
- `descriptionClassName?: string`
- `#default`

### `HeroStaticRadialGradientActions`
- `showCta?: boolean`
- `ctaProps?: Partial<HeroCTAProps>`
- `renderCta?: ((cta: VNode) => VNodeChild)`
- `#default { cta, options }`

### `HeroStaticRadialGradientCTA`
- `label?: VNodeChild`
- `href?: string`
- `target?: string`
- `rel?: string`
- `className?: string`
- `buttonClassName?: string`
- `@click (e: MouseEvent) => void`
- `#default`

### `HeroStaticRadialGradientBadges`
- `showBadges?: boolean`
- `techStack?: HeroTechItem[]`
- `renderBadge?: ((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)`
- `#default { tech, index, badge }`

### `HeroStaticRadialGradientVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

### `HeroStaticRadialGradientMobileVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HeroStaticRadialGradient } from './cult-ui/items/hero-static-radial-gradient'
</script>
<template>
  <HeroStaticRadialGradient
    title="Soft gradients."
    subtitle="Fine grain."
    description="Blend a vivid palette with a touch of grain. A static composition for interfaces that need room to breathe."
    :desktop-shader-props="{ grainOverlay: 0.32, radius: 0.9 }"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/bg-image-texture', target: '_self' }"
  />
</template>
```

## Component source · `hero-static-radial-gradient.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { staticRadialGradientFragmentShader, staticRadialGradientMeta } from '@paper-design/shaders'
import { sizing, shaderColor, colorList } from '../shared/shader'
import { createShaderHero } from '../shared/create-shader-hero'

export { AISDKIcon, NextjsIcon } from '../shared/hero-icons'
export type {
  HeroTechItem as HeroStaticRadialGradientTechItem,
  HeroCTAProps as HeroStaticRadialGradientCTAProps,
  HeroRootProps as HeroStaticRadialGradientRootProps,
  HeroHeadingProps as HeroStaticRadialGradientHeadingProps,
  HeroDescriptionProps as HeroStaticRadialGradientDescriptionProps,
  HeroActionsProps as HeroStaticRadialGradientActionsProps,
  HeroBadgesProps as HeroStaticRadialGradientBadgesProps,
  HeroVisualProps as HeroStaticRadialGradientVisualProps,
  HeroMobileVisualProps as HeroStaticRadialGradientMobileVisualProps,
  ShaderHeroProps as HeroStaticRadialGradientProps,
} from '../shared/create-shader-hero'

export const {
  Hero: HeroStaticRadialGradient,
  useHero: useHeroStaticRadialGradient,
  Root: HeroStaticRadialGradientRoot,
  Container: HeroStaticRadialGradientContainer,
  Content: HeroStaticRadialGradientContent,
  Heading: HeroStaticRadialGradientHeading,
  Description: HeroStaticRadialGradientDescription,
  Actions: HeroStaticRadialGradientActions,
  CTA: HeroStaticRadialGradientCTA,
  Badges: HeroStaticRadialGradientBadges,
  Visual: HeroStaticRadialGradientVisual,
  MobileVisual: HeroStaticRadialGradientMobileVisual,
} = /* @__PURE__ */ createShaderHero({
  name: 'HeroStaticRadialGradient',
  slug: 'hero-static-radial-gradient',
  desktop: {
    width: 1280,
    height: 720,
    colors: ['#ed40b3', '#adfa1e', '#6ef7cc'],
    colorBack: '#ffffff00',
    radius: 0.98,
    focalDistance: 0,
    focalAngle: 0,
    falloff: 0.9,
    mixing: 0.7,
    distortion: 0,
    distortionShift: 0,
    distortionFreq: 12,
    grainMixer: 1,
    grainOverlay: 0.5,
  },
  mobile: {
    colors: ['#ed40b3', '#adfa1e', '#6ef7cc'],
    colorBack: '#ffffff00',
    radius: 0.98,
    focalDistance: 0,
    focalAngle: 0,
    falloff: 0.9,
    mixing: 0.7,
    distortion: 0,
    distortionShift: 0,
    distortionFreq: 12,
    grainMixer: 1,
    grainOverlay: 0.5,
    style: { height: '100%', width: '100%' },
  },
  fragment: staticRadialGradientFragmentShader,
  fallback: 'radial-gradient(#ed40b3,#adfa1e,#6ef7cc)',

  uniforms: (p) => ({
    ...sizing(p),
    u_colorBack: shaderColor(p.colorBack ?? '#ffffff00'),
    ...colorList(p.colors ?? [], staticRadialGradientMeta.maxColorCount),
    u_radius: p.radius ?? 0.98,
    u_focalDistance: p.focalDistance ?? 0,
    u_focalAngle: p.focalAngle ?? 0,
    u_falloff: p.falloff ?? 0.9,
    u_mixing: p.mixing ?? 0.7,
    u_distortion: p.distortion ?? 0,
    u_distortionShift: p.distortionShift ?? 0,
    u_distortionFreq: p.distortionFreq ?? 12,
    u_grainMixer: p.grainMixer ?? 1,
    u_grainOverlay: p.grainOverlay ?? 0.5,
  }),
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
