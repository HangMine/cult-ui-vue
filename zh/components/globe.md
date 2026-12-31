# Globe (COBE) · Cult UI Vue

拖动三维地球仪，或用方向键旋转，查看网络地图上的城市标记。

只需要组件时安装 globe.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（globe-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/globe/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/globe.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/globe-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/globe.json
```

`src/cult-ui/items/globe.ts`

Vite · `src/App.vue`

```ts
import { MarketingHeroGlobe } from './cult-ui/items/globe'
```

```vue
<script setup lang="ts">
import { MarketingHeroGlobe } from './cult-ui/items/globe'
</script>
<template>
  <MarketingHeroGlobe
    title="Around the world."
    heading-subtitle="One release."
    subtitle="Drag or use the arrow keys to explore the network."
    orbit-phrase="Vue 3 · Global network · "
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { MarketingHeroGlobe } from '~~/src/cult-ui/items/globe'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/globe`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { MarketingHeroGlobe } from 'cult-ui-vue/globe'
import 'cult-ui-vue/styles/globe.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/globe.css'
import { MarketingHeroGlobe } from 'cult-ui-vue/globe'
</script>
<template>
  <MarketingHeroGlobe
    title="Around the world."
    heading-subtitle="One release."
    subtitle="Drag or use the arrow keys to explore the network."
    orbit-phrase="Vue 3 · Global network · "
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0` · `cobe@2.2.1`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/globe-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./globe-demo.json
```

`src/cult-ui/examples/globe.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import MarketingHeroGlobeDemo from './cult-ui/examples/globe.vue'
</script>

<template>
  <MarketingHeroGlobeDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import MarketingHeroGlobeDemo from '~~/src/cult-ui/examples/globe.vue'
</script>

<template>
  <MarketingHeroGlobeDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `MarketingHeroGlobe`
- `srTitle?: string`
- `title?: string`
- `headingSubtitle?: string`
- `subtitle?: string`
- `orbitPhrase?: string`
- `globeSize?: number`
- `hideEyebrow?: boolean`
- `#eyebrow`
- `#default`

### `DefaultShowcaseGlobe`
- `globeSize?: number`
- `title?: string`
- `orbitPhrase?: string`
- `hideCenterTitle?: boolean`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { MarketingHeroGlobe } from './cult-ui/items/globe'
</script>
<template>
  <MarketingHeroGlobe
    title="Around the world."
    heading-subtitle="One release."
    subtitle="Drag or use the arrow keys to explore the network."
    orbit-phrase="Vue 3 · Global network · "
  />
</template>
```

## 组件源码 · `globe.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { default as DefaultShowcaseGlobe } from '../shared/DefaultShowcaseGlobe.vue'
export {
  showcaseDefaultMarkers,
  showcaseDefaultArcs,
  stickerMarkers,
  liveMarkers,
  interactiveMarkers,
  polaroidMarkers,
  pulseMarkers,
  barMarkers,
  analyticsMarkers,
  flightArcs,
  flightMarkers,
  labelMarkers,
  satelliteMarkers,
  cdnMarkers,
  cdnArcs,
  weatherMarkers,
  showcaseConfigs,
  showcases,
  getShowcaseMarkers,
  getShowcaseArcs,
} from '../shared/globe-presets'
</script>
<script setup lang="ts">
import DefaultShowcaseGlobe from '../shared/DefaultShowcaseGlobe.vue'
const {
  title = 'Cult Pro',
  headingSubtitle = 'Sections you can ship today.',
  globeSize = 460,
} = defineProps<{
  srTitle?: string
  title?: string
  headingSubtitle?: string
  subtitle?: string
  orbitPhrase?: string
  globeSize?: number
  hideEyebrow?: boolean
}>()
</script>
<template>
  <section class="cu-planet-hero" :aria-label="srTitle || title">
    <div class="cu-planet-layout">
      <div>
        <p v-if="!hideEyebrow" class="cu-planet-brow">
          <slot name="eyebrow">From the registry · globe hero</slot>
        </p>
        <h2 data-slot="marketing-hero-globe-heading">
          <span v-for="(line, n) in [title, headingSubtitle]" :key="n"
            ><span
              v-for="(word, i) in line.split(' ')"
              :key="i"
              :style="{ animationDelay: i * 0.07 + n * 0.14 + 's' }"
              >{{ word }}{{ ' ' }}</span
            ></span
          >
        </h2>
        <div v-if="subtitle || $slots.default" class="cu-planet-subtitle">
          <slot>{{ subtitle }}</slot>
        </div>
      </div>
      <DefaultShowcaseGlobe
        :globe-size="globeSize"
        hide-center-title
        :orbit-phrase="orbitPhrase"
        :title="title"
      />
    </div>
  </section>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
