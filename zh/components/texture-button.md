# Texture Button · Cult UI Vue

保存预设，查看按钮的纹理、图标和文字如何随状态变化。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/texture-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/texture-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/texture-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-button.json
```

`src/cult-ui/items/texture-button.ts`

Vite · `src/App.vue`

```ts
import { TextureButton } from './cult-ui/items/texture-button'
```

Nuxt 4 · `app/app.vue`

```ts
import { TextureButton } from '~~/src/cult-ui/items/texture-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/texture-button`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { TextureButton } from 'cult-ui-vue/texture-button'
import 'cult-ui-vue/styles/texture-button.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./texture-button-demo.json
```

`src/cult-ui/examples/texture-button.vue`

## API

### `TextureButton`
- `variant?: "destructive" | "icon" | "secondary" | "primary" | "accent" | "minimal"`
- `size?: "default" | "sm" | "lg" | "icon"`
- `asChild?: boolean`
- `@click (event: MouseEvent) => void`
- `#default`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { TextureButton } from 'cult-ui-vue'
import { Check, Bookmark, Heart } from '@lucide/vue'
import { ref } from 'vue'
const saved = ref(false),
  liked = ref(true)
</script>
<template>
  <div class="cu-inline">
    <TextureButton :variant="saved ? 'secondary' : 'primary'" @click="saved = !saved"
      ><Check v-if="saved" :size="16" /><Bookmark v-else :size="16" />{{
        saved ? 'Saved' : 'Save preset'
      }}</TextureButton
    ><TextureButton
      variant="icon"
      size="icon"
      aria-label="Favorite"
      :aria-pressed="liked"
      @click="liked = !liked"
      ><Heart :fill="liked ? '#ff4d63' : 'none'" :size="17"
    /></TextureButton>
  </div>
</template>
```

## 组件源码 · `texture-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('button', Base)
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'accent' | 'destructive' | 'minimal' | 'icon'
    size?: 'default' | 'sm' | 'lg' | 'icon'
    asChild?: boolean
  }>(),
  { variant: 'primary', size: 'default' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <Primitive
    @click="emit('click', $event)"
    class="cu-press cu-texture-btn"
    :type="asChild ? undefined : 'button'"
    :as-child="asChild"
    as="button"
    :data-variant="variant"
    :data-size="size"
    ><slot
  /></Primitive>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
