# Collab Toolbar · Cult UI Vue

把设备切换、成员头像和操作按钮组合在同一工具栏，实时显示当前选项。

只需要组件时安装 collab-toolbar.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（collab-toolbar-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/collab-toolbar/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/collab-toolbar.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/collab-toolbar-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-toolbar.json
```

`src/cult-ui/items/collab-toolbar.ts`

Vite · `src/App.vue`

```ts
import { CollabToolbar } from './cult-ui/items/collab-toolbar'
```

```vue
<script setup lang="ts">
import { CollabToolbar } from './cult-ui/items/collab-toolbar'
</script>

<template>
  <CollabToolbar
    :groups="[['desktop', 'phone'], 'avatars', ['chat', 'layers']]"
    :avatars="[{ name: 'Alex', color: '#25826f' }]"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CollabToolbar } from '~~/src/cult-ui/items/collab-toolbar'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/collab-toolbar`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CollabToolbar } from 'cult-ui-vue/collab-toolbar'
import 'cult-ui-vue/styles/collab-toolbar.css'
```

```vue
<script setup lang="ts">
import { CollabToolbar } from 'cult-ui-vue/collab-toolbar'
import 'cult-ui-vue/styles/collab-toolbar.css'
</script>

<template>
  <CollabToolbar
    :groups="[['desktop', 'phone'], 'avatars', ['chat', 'layers']]"
    :avatars="[{ name: 'Alex', color: '#25826f' }]"
  />
</template>
```

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/collab-toolbar-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./collab-toolbar-demo.json
```

`src/cult-ui/examples/collab-toolbar.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CollabToolbarDemo from './cult-ui/examples/collab-toolbar.vue'
</script>

<template>
  <CollabToolbarDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CollabToolbarDemo from '~~/src/cult-ui/examples/collab-toolbar.vue'
</script>

<template>
  <CollabToolbarDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CollabToolbar`
- `groups: ToolbarGroup[]`（必填）
- `avatars?: Collaborator[]`
- `modelValue?: IconKey`
- `@select (key: IconKey) => void`
- `@update:modelValue (key: IconKey) => void`
- `#avatar { person }`
- `#default`

### `CollabToolbarIcon`
- `icon: IconKey`（必填）

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { CollabToolbar } from './cult-ui/items/collab-toolbar'
import { ref } from 'vue'
const active = ref<
  | 'desktop'
  | 'phone'
  | 'compass'
  | 'chat'
  | 'layers'
  | 'upload'
  | 'chrome'
  | 'inbox'
  | 'toggle'
  | 'menu'
>('desktop')
</script>
<template>
  <div style="display: grid; justify-items: center; gap: 16px">
    <CollabToolbar
      v-model="active"
      :groups="[['desktop', 'phone', 'compass'], 'avatars', ['chat', 'layers', 'upload']]"
      :avatars="[
        { name: 'Jason Kim', color: '#3882bb' },
        { name: 'Nikki Li', color: '#df7142' },
        { name: 'Hiba', color: '#21a597' },
      ]"
    />
    <small role="status">Selected · {{ active }}</small>
  </div>
</template>
```

## 组件源码 · `collab-toolbar.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { icons, CollabToolbarIcon, CollabToolbarDivider } from '../shared/collab'
</script>
<script setup lang="ts">
import {
  CollabToolbarIcon,
  CollabToolbarDivider,
  type Collaborator,
  type IconKey,
  type ToolbarGroup,
} from '../shared/collab'
import CollabAvatar from './collab-avatar.vue'
defineProps<{ groups: ToolbarGroup[]; avatars?: Collaborator[]; modelValue?: IconKey }>()
const emit = defineEmits<{ 'update:modelValue': [key: IconKey]; select: [key: IconKey] }>()
function select(key: IconKey) {
  emit('update:modelValue', key)
  emit('select', key)
}
</script>
<template>
  <div class="cu-collab-toolbar" data-slot="collab-toolbar" role="group" aria-label="Collaboration">
    <template v-for="(group, i) in groups" :key="i">
      <CollabToolbarDivider v-if="i" />
      <div v-if="Array.isArray(group)" class="cu-tool-icons">
        <CollabToolbarIcon
          v-for="icon in group"
          :key="icon"
          :icon="icon"
          :aria-pressed="modelValue === icon"
          @click="select(icon)"
        />
      </div>
      <div v-else class="cu-tool-avatars">
        <template v-for="person in avatars" :key="person.name">
          <slot name="avatar" :person="person">
            <img
              v-if="person.imageUrl"
              width="24"
              height="24"
              :alt="person.name"
              :src="person.imageUrl"
              :title="person.name"
            />
            <CollabAvatar v-else :name="person.name" :color="person.color" />
          </slot>
        </template>
      </div>
    </template>
    <slot />
  </div>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
