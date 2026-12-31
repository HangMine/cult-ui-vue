# Background Texture · Cult UI Vue

在纸张样本上切换背景图片，比较不同材质的颗粒感。

只需要组件时安装 bg-image-texture.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（bg-image-texture-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/bg-image-texture/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-image-texture.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/bg-image-texture-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-image-texture.json
```

`src/cult-ui/items/bg-image-texture.ts`

Vite · `src/App.vue`

```ts
import { BackgroundImageTexture } from './cult-ui/items/bg-image-texture'
```

```vue
<script setup lang="ts">
import { BackgroundImageTexture } from './cult-ui/items/bg-image-texture'
</script>

<template>
  <BackgroundImageTexture variant="grid-noise" :opacity="1">
    <div style="padding: 64px">Paper study</div>
  </BackgroundImageTexture>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { BackgroundImageTexture } from '~~/src/cult-ui/items/bg-image-texture'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/bg-image-texture`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { BackgroundImageTexture } from 'cult-ui-vue/bg-image-texture'
import 'cult-ui-vue/styles/bg-image-texture.css'
```

```vue
<script setup lang="ts">
import { BackgroundImageTexture } from 'cult-ui-vue/bg-image-texture'
import 'cult-ui-vue/styles/bg-image-texture.css'
</script>

<template>
  <BackgroundImageTexture variant="grid-noise" :opacity="1">
    <div style="padding: 64px">Paper study</div>
  </BackgroundImageTexture>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/bg-image-texture-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./bg-image-texture-demo.json
```

`src/cult-ui/examples/bg-image-texture.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import BackgroundImageTextureDemo from './cult-ui/examples/bg-image-texture.vue'
</script>

<template>
  <BackgroundImageTextureDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import BackgroundImageTextureDemo from '~~/src/cult-ui/examples/bg-image-texture.vue'
</script>

<template>
  <BackgroundImageTextureDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `BackgroundImageTexture`
- `variant?: TextureVariant`
- `opacity?: number`
- `className?: string`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { BackgroundImageTexture } from './cult-ui/items/bg-image-texture'
import { ref } from 'vue'
const variants = [
  'fabric-of-squares',
  'grid-noise',
  'inflicted',
  'debut-light',
  'groovepaper',
  'none',
] as const
const value = ref<(typeof variants)[number]>('fabric-of-squares')
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 14px; width: min(100%, 480px)">
    <BackgroundImageTexture
      :variant="value"
      :opacity="1"
      style="overflow: hidden; width: 100%; background: var(--cu-bg); border-radius: 12px"
    >
      <div
        style="min-height: 205px; display: grid; place-items: center; font: italic 40px Georgia"
        :style="{
          color: value === 'inflicted' ? 'white' : value === 'none' ? 'var(--cu-ink)' : '#243933',
        }"
      >
        Paper study
      </div>
    </BackgroundImageTexture>
    <div class="cu-inline" role="group" aria-label="Texture samples">
      <button
        v-for="texture in variants.slice(0, 5)"
        :key="texture"
        type="button"
        :aria-label="texture"
        :aria-pressed="texture === value"
        @click="value = texture"
        style="
          cursor: pointer;
          width: 42px;
          height: 42px;
          border: 1px solid var(--cu-line);
          border-radius: 12px;
          padding: 0;
          background: transparent;
          outline-offset: 2px;
        "
        :style="{ outline: texture === value ? '2px solid var(--cu-ink)' : undefined }"
      >
        <BackgroundImageTexture
          :variant="texture"
          :opacity="1"
          style="height: 100%; border-radius: inherit; overflow: hidden"
        />
      </button>
    </div>
    <select class="cu-action cu-subtle" v-model="value" aria-label="Paper texture">
      <option v-for="name in variants" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
```

## 组件源码 · `bg-image-texture.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export type TextureVariant =
  'fabric-of-squares' | 'grid-noise' | 'inflicted' | 'debut-light' | 'groovepaper' | 'none'
</script>
<script setup lang="ts">
// The public keys also accept configurations saved before the artwork refresh.
const weave =
  'linear-gradient(30deg,#ffffff49 12%,transparent 12% 88%,#ffffff49 88%),linear-gradient(150deg,#ffffff49 12%,transparent 12% 88%,#ffffff49 88%)'
const variants = {
  'fabric-of-squares': {
    backgroundColor: '#f5e7cf',
    backgroundImage:
      'repeating-linear-gradient(0deg,#ba955d18 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,#b18e5619 0 1px,transparent 1px 4px),repeating-linear-gradient(35deg,#fff3 0 1px,transparent 1px 3px)',
  },
  'grid-noise': {
    backgroundColor: '#c1e5d3',
    backgroundImage: 'radial-gradient(#397d6359 1px,transparent 1.25px)',
    backgroundSize: '6px 6px',
  },
  inflicted: {
    backgroundColor: '#223031',
    backgroundImage: 'repeating-linear-gradient(-45deg,#b8eaca1e 0 1px,transparent 1px 5px)',
  },
  'debut-light': {
    backgroundColor: '#eed4c8',
    backgroundImage:
      'repeating-radial-gradient(ellipse 110% 135% at 35% 130%,transparent 0 6px,#90514124 6px 7px)',
  },
  groovepaper: {
    backgroundColor: '#c4ccdf',
    backgroundImage: weave + ',' + weave,
    backgroundSize: '12px 21px',
    backgroundPosition: '0 0,0 0,6px 10.5px,6px 10.5px',
  },
}
withDefaults(defineProps<{ variant?: TextureVariant; opacity?: number; className?: string }>(), {
  variant: 'fabric-of-squares',
  opacity: 0.5,
})
</script>
<template>
  <div class="cu-image-texture" :class="className">
    <div
      v-if="variant !== 'none'"
      class="cu-overlay"
      aria-hidden="true"
      :style="{ ...variants[variant], opacity }"
    />
    <div v-if="$slots.default" style="position: relative"><slot /></div>
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
