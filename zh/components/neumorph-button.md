# Neumorph Button · Cult UI Vue

试点带柔和阴影的确认与取消按钮，查看提交时的加载状态。

只需要组件时安装 neumorph-button.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（neumorph-button-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/neumorph-button/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/neumorph-button.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/neumorph-button-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-button.json
```

`src/cult-ui/items/neumorph-button.ts`

Vite · `src/App.vue`

```ts
import { NeumorphButton } from './cult-ui/items/neumorph-button'
```

```vue
<script setup lang="ts">
import { NeumorphButton } from './cult-ui/items/neumorph-button'
</script>

<template>
  <NeumorphButton intent="primary">Continue</NeumorphButton>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { NeumorphButton } from '~~/src/cult-ui/items/neumorph-button'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/neumorph-button`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { NeumorphButton } from 'cult-ui-vue/neumorph-button'
import 'cult-ui-vue/styles/neumorph-button.css'
```

```vue
<script setup lang="ts">
import { NeumorphButton } from 'cult-ui-vue/neumorph-button'
import 'cult-ui-vue/styles/neumorph-button.css'
</script>

<template>
  <NeumorphButton intent="primary">Continue</NeumorphButton>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/neumorph-button-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./neumorph-button-demo.json
```

`src/cult-ui/examples/neumorph-button.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import NeumorphButtonDemo from './cult-ui/examples/neumorph-button.vue'
</script>

<template>
  <NeumorphButtonDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import NeumorphButtonDemo from '~~/src/cult-ui/examples/neumorph-button.vue'
</script>

<template>
  <NeumorphButtonDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `NeumorphButton`
- `intent?: "default" | "secondary" | "primary" | "danger"`
- `size?: "large" | "medium" | "small"`
- `loading?: boolean`
- `disabled?: boolean`
- `fullWidth?: boolean`
- `type?: "reset" | "button" | "submit"`
- `@click (event: MouseEvent) => void`
- `#loading`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { NeumorphButton } from './cult-ui/items/neumorph-button'
import { ref, onBeforeUnmount } from 'vue'
const loading = ref(false)
let timer: ReturnType<typeof setTimeout>
function submit() {
  clearTimeout(timer)
  loading.value = true
  timer = setTimeout(() => (loading.value = false), 1400)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div class="cu-inline">
    <NeumorphButton size="small" @click="loading = false">Cancel</NeumorphButton
    ><NeumorphButton size="small" intent="primary" :loading="loading" @click="submit"
      >Confirm</NeumorphButton
    >
  </div>
</template>
```

## 组件源码 · `neumorph-button.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
withDefaults(
  defineProps<{
    intent?: 'default' | 'primary' | 'secondary' | 'danger'
    size?: 'small' | 'medium' | 'large'
    loading?: boolean
    disabled?: boolean
    fullWidth?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  { intent: 'default', size: 'medium', type: 'button' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <button
    @click="emit('click', $event)"
    class="cu-press cu-neumorph"
    :type="type"
    :data-size="size"
    :data-intent="intent"
    :style="{ width: fullWidth ? '100%' : undefined }"
    :disabled="disabled || loading"
    :aria-busy="loading"
  >
    <span v-if="loading" class="cu-spinner" aria-hidden="true" /><slot v-if="loading" name="loading"
      >Loading</slot
    ><slot v-else />
  </button>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
