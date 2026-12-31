# Texture Card · Cult UI Vue

查看设计评审邀请中的时间和成员头像，尝试接受或拒绝邀请。

只需要组件时安装 texture-card.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（texture-card-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/texture-card/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/texture-card.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/texture-card-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-card.json
```

`src/cult-ui/items/texture-card.ts`

Vite · `src/App.vue`

```ts
import { TextureCard } from './cult-ui/items/texture-card'
```

```vue
<script setup lang="ts">
import {
  TextureCardStyled,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardContent,
} from './cult-ui/items/texture-card'
</script>

<template>
  <TextureCardStyled>
    <TextureCardHeader><TextureCardTitle>Design review</TextureCardTitle></TextureCardHeader>
    <TextureCardContent>Friday at 10:30</TextureCardContent>
  </TextureCardStyled>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextureCard } from '~~/src/cult-ui/items/texture-card'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/texture-card`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextureCard } from 'cult-ui-vue/texture-card'
import 'cult-ui-vue/styles/texture-card.css'
```

```vue
<script setup lang="ts">
import {
  TextureCardStyled,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardContent,
} from 'cult-ui-vue/texture-card'
import 'cult-ui-vue/styles/texture-card.css'
</script>

<template>
  <TextureCardStyled>
    <TextureCardHeader><TextureCardTitle>Design review</TextureCardTitle></TextureCardHeader>
    <TextureCardContent>Friday at 10:30</TextureCardContent>
  </TextureCardStyled>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-card-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./texture-card-demo.json
```

`src/cult-ui/examples/texture-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextureCardDemo from './cult-ui/examples/texture-card.vue'
</script>

<template>
  <TextureCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextureCardDemo from '~~/src/cult-ui/examples/texture-card.vue'
</script>

<template>
  <TextureCardDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextureCard`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardStyled`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureSeparator`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { TextureCardStyled, TextureCardHeader, TextureCardTitle, TextureCardDescription, TextureSeparator, TextureCardContent, TextureCardFooter } from './cult-ui/items/texture-card'
import { TextureButton } from './cult-ui/items/texture-button'
import { Check } from '@lucide/vue'
import { ref } from 'vue'
const response = ref('')
</script>
<template>
  <TextureCardStyled style="width: min(100%, 328px)">
    <TextureCardHeader
      ><TextureCardTitle>Design review</TextureCardTitle
      ><TextureCardDescription>Friday · 10:30 – 11:00 AM</TextureCardDescription></TextureCardHeader
    >
    <TextureSeparator />
    <TextureCardContent
      ><div class="people">
        <span v-for="person in ['J', 'M', 'K']" :key="person">{{ person }}</span><small
          >+4 invited</small
        >
      </div></TextureCardContent
    >
    <TextureCardFooter
      ><TextureButton
        variant="secondary"
        size="sm"
        :aria-pressed="response === 'Declined'"
        @click="response = 'Declined'"
        >{{ response === 'Declined' ? 'Declined' : 'Decline' }}</TextureButton
      ><TextureButton size="sm" :aria-pressed="response === 'Accepted'" @click="response = 'Accepted'"
        ><Check :size="14" />{{ response === 'Accepted' ? 'Accepted' : 'Accept' }}</TextureButton
      ></TextureCardFooter
    >
  </TextureCardStyled>
</template>
<style scoped>
.people {
  display: flex;
  align-items: center;
  padding: 2px 0;
}
.people span {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 650;
  border: 2px solid var(--cu-surface);
  background: #b3ecd8;
  color: #194c47;
}
.people span + span {
  margin-left: -7px;
  background: #ffcfab;
  color: #6c362b;
}
.people span:nth-child(3) {
  background: #c4bafe;
  color: #513791;
}
.people small {
  margin-left: 10px;
  color: var(--cu-dim);
}
</style>
```

## 组件源码 · `texture-card.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { part } from '../shared/primitive'
export const TextureCard = part('TextureCard', 'article', 'cu-texture-card')
export const TextureCardStyled = part(
  'TextureCardStyled',
  'article',
  'cu-texture-card cu-texture-styled',
)
export const TextureCardHeader = part('TextureCardHeader', 'header', 'cu-card-header')
export const TextureCardTitle = part('TextureCardTitle', 'h3', 'cu-card-title')
export const TextureCardDescription = part('TextureCardDescription', 'p', 'cu-card-description')
export const TextureCardContent = part('TextureCardContent', 'div', 'cu-card-content')
export const TextureCardFooter = part('TextureCardFooter', 'footer', 'cu-card-footer')
export const TextureSeparator = part('TextureSeparator', 'div', 'cu-texture-separator', {
  role: 'separator',
})
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
