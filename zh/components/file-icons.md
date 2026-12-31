# File Icons · Cult UI Vue

浏览文件与工具图标网格，查看图标在 Vue 中的导入和排列方式。

只需要组件时安装 file-icons.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（file-icons-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/file-icons/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/file-icons.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/file-icons-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/file-icons.json
```

`src/cult-ui/items/file-icons.ts`

Vite · `src/App.vue`

```ts
import { FileIcons } from './cult-ui/items/file-icons'
```

```vue
<script setup lang="ts">
import { FileIcons, Icons } from './cult-ui/items/file-icons'
</script>
<template>
  <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; width: min(100%, 280px)">
    <span
      v-for="(_, name) in Icons"
      :key="name"
      :title="name"
      style="display: grid; place-items: center; font-size: 25px"
    >
      <FileIcons :language="name" role="img" :aria-label="name" />
    </span>
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FileIcons } from '~~/src/cult-ui/items/file-icons'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/file-icons`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FileIcons } from 'cult-ui-vue/file-icons'
import 'cult-ui-vue/styles/file-icons.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/file-icons.css'
import { FileIcons, Icons } from 'cult-ui-vue/file-icons'
</script>
<template>
  <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; width: min(100%, 280px)">
    <span
      v-for="(_, name) in Icons"
      :key="name"
      :title="name"
      style="display: grid; place-items: center; font-size: 25px"
    >
      <FileIcons :language="name" role="img" :aria-label="name" />
    </span>
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/file-icons-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./file-icons-demo.json
```

`src/cult-ui/examples/file-icons.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FileIconsDemo from './cult-ui/examples/file-icons.vue'
</script>

<template>
  <FileIconsDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FileIconsDemo from '~~/src/cult-ui/examples/file-icons.vue'
</script>

<template>
  <FileIconsDemo />
</template>
```

这里只提供界面和本地交互。请在自己的应用里接入实际服务。

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FileIcons`
- `language: string`（必填）

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { FileIcons, Icons } from './cult-ui/items/file-icons'
</script>
<template>
  <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 18px; width: min(100%, 280px)">
    <span
      v-for="(_, name) in Icons"
      :key="name"
      :title="name"
      style="display: grid; place-items: center; font-size: 25px"
    >
      <FileIcons :language="name" role="img" :aria-label="name" />
    </span>
  </div>
</template>
```

## 组件源码 · `file-icons.tsx`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```tsx
import { glyph, type Drawing } from '../shared/artwork'
import { withNativeAttrs } from '../shared/native-attrs'
// SVG artwork from the Cult UI file-icons registry entry. See LICENSE.
import { File, FileCode, FileJson, Palette, Terminal } from '@lucide/vue'
import { defineComponent, type SVGAttributes } from 'vue'
type IconProps = SVGAttributes
// Preserve existing keys and file extension lookup. These are decorative glyphs,
// not official product or payment marks.
const symbol = (name: Drawing) => (props: IconProps) =>
  glyph(name, { width: 24, height: 24, 'aria-hidden': undefined, ...props })
export const Icons = {
  logo: symbol('Stack'),
  twitter: symbol('Pulse'),
  gitHub: symbol('Loop'),
  radix: symbol('Tile'),
  aria: symbol('Bloom'),
  npm: symbol('Tide'),
  yarn: symbol('Loop'),
  pnpm: symbol('Pixel'),
  react: symbol('Grove'),
  tailwind: symbol('Pulse'),
  google: symbol('Bloom'),
  apple: symbol('Grove'),
  paypal: symbol('Tile'),
  spinner: (props: IconProps) => (
    <svg
      fill="none"
      height="24"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  ),
  json: (props: IconProps) => <FileJson {...props} fill="none" />,
  ts: (props: IconProps) => <FileCode {...props} fill="none" />,
  css: (props: IconProps) => <Palette {...props} fill="none" />,
  bash: (props: IconProps) => <Terminal {...props} fill="none" />,
  v0: symbol('Tile'),
}
export function getIconForLanguageExtension(language: string) {
  const name =
    language.toLowerCase() === 'github' ? 'gitHub' : language.toLowerCase().split('.').at(-1) || ''
  const key =
    (
      {
        js: 'ts',
        jsx: 'ts',
        tsx: 'ts',
        typescript: 'ts',
        javascript: 'ts',
        scss: 'css',
        shell: 'bash',
        sh: 'bash',
      } as Record<string, string>
    )[name] ?? name
  const Icon = Object.hasOwn(Icons, key) ? Icons[key as keyof typeof Icons] : undefined
  return Icon ? <Icon width="1em" height="1em" fill="currentColor" /> : <File size="1em" />
}
export const FileIcons = withNativeAttrs(
  'svg',
  defineComponent({
    name: 'FileIcons',
    props: { language: { type: String, required: true } },
    setup(p) {
      return () => getIconForLanguageExtension(p.language)
    },
  }),
)
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
