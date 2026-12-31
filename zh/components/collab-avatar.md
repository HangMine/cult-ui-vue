# Collab Avatar · Cult UI Vue

根据姓名生成首字母头像，用不同背景色区分未设置头像的协作者。

只需要组件时安装 collab-avatar.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（collab-avatar-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/collab-avatar/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/collab-avatar.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/collab-avatar-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-avatar.json
```

`src/cult-ui/items/collab-avatar.ts`

Vite · `src/App.vue`

```ts
import { CollabAvatar } from './cult-ui/items/collab-avatar'
```

```vue
<script setup lang="ts">
import { CollabAvatar } from './cult-ui/items/collab-avatar'
</script>
<template>
  <div class="cu-inline">
    <CollabAvatar
      v-for="(name, i) in ['Daniel Lo', 'Mei Wong', 'Lee', 'Taylor Jensen']"
      :key="name"
      :name="name"
      :size="48"
      :color="['#8461da', '#dc3b6e', '#22946e', '#327bdb'][i]"
    />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CollabAvatar } from '~~/src/cult-ui/items/collab-avatar'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/collab-avatar`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CollabAvatar } from 'cult-ui-vue/collab-avatar'
import 'cult-ui-vue/styles/collab-avatar.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/collab-avatar.css'
import { CollabAvatar } from 'cult-ui-vue/collab-avatar'
</script>
<template>
  <div class="cu-inline">
    <CollabAvatar
      v-for="(name, i) in ['Daniel Lo', 'Mei Wong', 'Lee', 'Taylor Jensen']"
      :key="name"
      :name="name"
      :size="48"
      :color="['#8461da', '#dc3b6e', '#22946e', '#327bdb'][i]"
    />
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-avatar-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./collab-avatar-demo.json
```

`src/cult-ui/examples/collab-avatar.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CollabAvatarDemo from './cult-ui/examples/collab-avatar.vue'
</script>

<template>
  <CollabAvatarDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CollabAvatarDemo from '~~/src/cult-ui/examples/collab-avatar.vue'
</script>

<template>
  <CollabAvatarDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CollabAvatar`
- `name: string`（必填）
- `color?: string`
- `size?: number`
- `className?: string`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { CollabAvatar } from './cult-ui/items/collab-avatar'
</script>
<template>
  <div class="cu-inline">
    <CollabAvatar
      v-for="(name, i) in ['Daniel Lo', 'Mei Wong', 'Lee', 'Taylor Jensen']"
      :key="name"
      :name="name"
      :size="48"
      :color="['#8461da', '#dc3b6e', '#22946e', '#327bdb'][i]"
    />
  </div>
</template>
```

## 组件源码 · `collab-avatar.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script setup lang="ts">
import { computed } from 'vue'
const p = withDefaults(
  defineProps<{ name: string; color?: string; size?: number; className?: string }>(),
  { color: '#4f46e5', size: 24 },
)
const initials = computed(() => {
  const words = p.name.trim().split(/\s+/)
  return (
    words.length > 1
      ? words
          .slice(0, 2)
          .map((w) => [...w][0])
          .join('')
      : Array.from(words[0] ?? '')
          .slice(0, 2)
          .join('')
  ).toUpperCase()
})
</script>
<template>
  <span
    data-slot="collab-avatar"
    class="cu-collab-avatar"
    :class="className"
    :title="name"
    role="img"
    :aria-label="name"
    :style="{
      '--person': color,
      width: size + 'px',
      height: size + 'px',
      fontSize: size * 0.38 + 'px',
    }"
    ><span aria-hidden="true">{{ initials }}</span></span
  >
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
