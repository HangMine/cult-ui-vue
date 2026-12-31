# Hero Heatmap · Cult UI Vue

Turn a transparent mark into a glowing WebGL heatmap with a CSS fallback.

Install hero-heatmap.json to use the component in your own layout. Choose Include demo (hero-heatmap-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/hero-heatmap/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/hero-heatmap.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/hero-heatmap-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-heatmap.json
```

`src/cult-ui/items/hero-heatmap.ts`

Vite · `src/App.vue`

```ts
import { HeroHeatmap } from './cult-ui/items/hero-heatmap'
```

```vue
<script setup lang="ts">
import { HeroHeatmap } from './cult-ui/items/hero-heatmap'
</script>
<template>
  <HeroHeatmap
    title="Heat signature."
    subtitle="One symbol."
    description="Transform a transparent mark into a glowing field. Adjust the contour and let the colors travel."
    :inner-glow="0.55"
    :outer-glow="0.45"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/hero-liquid-metal', target: '_self' }"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HeroHeatmap } from '~~/src/cult-ui/items/hero-heatmap'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/hero-heatmap`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HeroHeatmap } from 'cult-ui-vue/hero-heatmap'
import 'cult-ui-vue/styles/hero-heatmap.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/hero-heatmap.css'
import { HeroHeatmap } from 'cult-ui-vue/hero-heatmap'
</script>
<template>
  <HeroHeatmap
    title="Heat signature."
    subtitle="One symbol."
    description="Transform a transparent mark into a glowing field. Adjust the contour and let the colors travel."
    :inner-glow="0.55"
    :outer-glow="0.45"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/hero-liquid-metal', target: '_self' }"
  />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@paper-design/shaders@0.0.84`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/hero-heatmap-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./hero-heatmap-demo.json
```

`src/cult-ui/examples/hero-heatmap.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HeroHeatmapDemo from './cult-ui/examples/hero-heatmap.vue'
</script>

<template>
  <HeroHeatmapDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HeroHeatmapDemo from '~~/src/cult-ui/examples/hero-heatmap.vue'
</script>

<template>
  <HeroHeatmapDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `HeroHeatmap`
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

### `HeroHeatmapRoot`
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

### `HeroHeatmapContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroHeatmapContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `HeroHeatmapHeading`
- `title?: VNodeChild`
- `subtitle?: VNodeChild`
- `headingClassName?: string`
- `#default`
- `#title`
- `#subtitle`

### `HeroHeatmapDescription`
- `description?: VNodeChild`
- `descriptionClassName?: string`
- `#default`

### `HeroHeatmapActions`
- `showCta?: boolean`
- `ctaProps?: Partial<HeroCTAProps>`
- `renderCta?: ((cta: VNode) => VNodeChild)`
- `#default { cta, options }`

### `HeroHeatmapCTA`
- `label?: VNodeChild`
- `href?: string`
- `target?: string`
- `rel?: string`
- `className?: string`
- `buttonClassName?: string`
- `@click (e: MouseEvent) => void`
- `#default`

### `HeroHeatmapBadges`
- `showBadges?: boolean`
- `techStack?: HeroTechItem[]`
- `renderBadge?: ((tech: HeroTechItem, index: number, defaultBadge: VNode) => VNodeChild)`
- `#default { tech, index, badge }`

### `HeroHeatmapVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

### `HeroHeatmapMobileVisual`
- `desktopShaderProps?: HeroShaderParams`
- `desktopClassName?: string`
- `mobileShaderProps?: HeroShaderParams`
- `#default { options }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { HeroHeatmap } from './cult-ui/items/hero-heatmap'
</script>
<template>
  <HeroHeatmap
    title="Heat signature."
    subtitle="One symbol."
    description="Transform a transparent mark into a glowing field. Adjust the contour and let the colors travel."
    :inner-glow="0.55"
    :outer-glow="0.45"
    :tech-stack="[
      { name: 'Vue', version: '3' },
      { name: 'WebGL', version: '2' },
    ]"
    :cta-props="{ label: 'Explore effects', href: '#/hero-liquid-metal', target: '_self' }"
  />
</template>
```

## Component source · `hero-heatmap.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { heatmapFragmentShader, heatmapMeta, toProcessedHeatmap } from '@paper-design/shaders'
import { sizing, shaderColor, colorList } from '../shared/shader'
import { createShaderHero } from '../shared/create-shader-hero'
import { mintHeat } from '../shared/mint-heat'
import mark from '../assets/mint-fold.svg'
import maskUrl from '../assets/heatmap-mask.png'
export { AISDKIcon, NextjsIcon } from '../shared/hero-icons'
export type {
  HeroTechItem as HeroHeatmapTechItem,
  HeroCTAProps as HeroHeatmapCTAProps,
  HeroRootProps as HeroHeatmapRootProps,
  HeroHeadingProps as HeroHeatmapHeadingProps,
  HeroDescriptionProps as HeroHeatmapDescriptionProps,
  HeroActionsProps as HeroHeatmapActionsProps,
  HeroBadgesProps as HeroHeatmapBadgesProps,
  HeroVisualProps as HeroHeatmapVisualProps,
  HeroMobileVisualProps as HeroHeatmapMobileVisualProps,
  ShaderHeroProps as HeroHeatmapProps,
} from '../shared/create-shader-hero'
export type { HeroShaderParams as HeroHeatmapShaderOverrides } from '../shared/hero-shader'
export const {
  Hero: HeroHeatmap,
  useHero: useHeroHeatmap,
  Root: HeroHeatmapRoot,
  Container: HeroHeatmapContainer,
  Content: HeroHeatmapContent,
  Heading: HeroHeatmapHeading,
  Description: HeroHeatmapDescription,
  Actions: HeroHeatmapActions,
  CTA: HeroHeatmapCTA,
  Badges: HeroHeatmapBadges,
  Visual: HeroHeatmapVisual,
  MobileVisual: HeroHeatmapMobileVisual,
} = /* @__PURE__ */ createShaderHero({
  name: 'HeroHeatmap',
  slug: 'hero-heatmap',
  desktop: {
    width: 1280,
    height: 720,
    image: mark,
    fit: 'contain',
    colors: ['#08084a', '#083bfe', '#01b9ed', '#00f2ac', '#47ffad', '#b7ffd0', '#fffed1'],
    colorBack: '#040618',
    contour: 0.5,
    angle: 0,
    noise: 0,
    innerGlow: 0.5,
    outerGlow: 0.5,
    speed: 0.58,
    scale: 0.93,
  },
  mobile: {
    image: mark,
    fit: 'contain',
    colors: ['#08084a', '#083bfe', '#01b9ed', '#00f2ac', '#47ffad', '#b7ffd0', '#fffed1'],
    colorBack: '#00000000',
    contour: 0.5,
    angle: 0,
    noise: 0,
    innerGlow: 0.4,
    outerGlow: 0.35,
    speed: 0.58,
    scale: 0.88,
    style: { height: '100%', width: '100%' },
  },
  fragment: heatmapFragmentShader,
  bundledFragment: mintHeat,
  maskUrl,
  fallback: 'radial-gradient(#fffed1,#00f2ac,#0846fb,#040618)',
  process: async (url) => (await toProcessedHeatmap(url)).blob,
  uniforms: (p, mask) => ({
    ...sizing(p),
    u_colorBack: shaderColor(p.colorBack ?? '#ffffff00'),
    ...colorList(p.colors ?? [], heatmapMeta.maxColorCount),
    u_contour: p.contour ?? 0.5,
    u_angle: p.angle ?? 0,
    u_noise: p.noise ?? 0,
    u_innerGlow: p.innerGlow ?? 0.5,
    u_outerGlow: p.outerGlow ?? 0.5,
    u_image: mask,
  }),
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
