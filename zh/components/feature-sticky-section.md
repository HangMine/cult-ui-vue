# Feature Sticky Section · Cult UI Vue

滚动浏览开源项目，观察固定导航中的选中项如何跟随内容变化。

只需要组件时安装 feature-sticky-section.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（feature-sticky-section-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/feature-sticky-section/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-sticky-section.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/feature-sticky-section-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-sticky-section.json
```

`src/cult-ui/items/feature-sticky-section.ts`

Vite · `src/App.vue`

```ts
import { OSSSection } from './cult-ui/items/feature-sticky-section'
```

```vue
<script setup lang="ts">
import { OSSSection } from './cult-ui/items/feature-sticky-section'
</script>
<template>
  <div style="width: 100%">
    <OSSSection /><small style="display: block; text-align: center; margin-top: 12px; opacity: 0.75"
      >Illustrative statistics from the source demo</small
    >
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { OSSSection } from '~~/src/cult-ui/items/feature-sticky-section'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-sticky-section`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { OSSSection } from 'cult-ui-vue/feature-sticky-section'
import 'cult-ui-vue/styles/feature-sticky-section.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/feature-sticky-section.css'
import { OSSSection } from 'cult-ui-vue/feature-sticky-section'
</script>
<template>
  <div style="width: 100%">
    <OSSSection /><small style="display: block; text-align: center; margin-top: 12px; opacity: 0.75"
      >Illustrative statistics from the source demo</small
    >
  </div>
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-sticky-section-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./feature-sticky-section-demo.json
```

`src/cult-ui/examples/feature-sticky-section.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import OSSSectionDemo from './cult-ui/examples/feature-sticky-section.vue'
</script>

<template>
  <OSSSectionDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import OSSSectionDemo from '~~/src/cult-ui/examples/feature-sticky-section.vue'
</script>

<template>
  <OSSSectionDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `OSSSection`
- `projects?: OSSProject[]`
- `#image { project, index }`

### `StickySection.Root`
- `defaultValue?: number`
- `asChild?: boolean`
- `modelValue?: number`
- `value?: number`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `@valueChange (...args: any[]) => void`
- `#default { activeIndex, scrollToPanel }`

### `StickySection.List`
- `asChild?: boolean`

### `StickySection.Item`
- `index: number`（必填）
- `asChild?: boolean`

### `StickySection.Trigger`
- `index: number`（必填）
- `asChild?: boolean`
- `#default { active }`

### `StickySection.Content`
- `asChild?: boolean`

### `StickySection.Panel`
- `index: number`（必填）
- `asChild?: boolean`
- `#default { active }`

### `StickySection.Wrapper`
- `asChild?: boolean`

### `OSSSectionComponents.Container`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OSSSectionComponents.Sidebar`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OSSSectionComponents.SidebarList`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OSSSectionComponents.SidebarItem`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OSSSectionComponents.Panels`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OSSSectionComponents.PanelGrid`
- `withBottomBorder?: boolean`
- `#default`

### `OSSSectionComponents.PanelContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `OSSSectionComponents.PanelImage`
- `src: string`（必填）
- `alt: string`（必填）

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { OSSSection } from './cult-ui/items/feature-sticky-section'
</script>
<template>
  <div style="width: 100%">
    <OSSSection /><small style="display: block; text-align: center; margin-top: 12px; opacity: 0.75"
      >Illustrative statistics from the source demo</small
    >
  </div>
</template>
```

## 组件源码 · `feature-sticky-section.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export { StickySection } from '../shared/sticky'
export { defaultOSSSectionProjects } from '../shared/oss-projects'
export { OSSSectionComponents } from '../shared/oss-section'
</script>
<script setup lang="ts">
import { ArrowUpRight, Star, Users } from '@lucide/vue'
import { StickySection as S } from '../shared/sticky'
import { OSSSectionComponents as C, ProjectIcon } from '../shared/oss-section'
import { defaultOSSSectionProjects, type OSSProject } from '../shared/oss-projects'
const { projects = defaultOSSSectionProjects } = defineProps<{ projects?: OSSProject[] }>()
</script>
<template>
  <S.Root class="cu-oss">
    <C.Container>
      <C.Sidebar>
        <S.List as-child
          ><C.SidebarList>
            <S.Item v-for="(project, i) in projects" :key="project.id" as-child :index="i">
              <C.SidebarItem
                ><S.Trigger :index="i"
                  ><ProjectIcon :icon="project.icon" />{{ project.name }}</S.Trigger
                ></C.SidebarItem
              >
            </S.Item>
          </C.SidebarList></S.List
        >
      </C.Sidebar>
      <S.Content as-child
        ><C.Panels>
          <S.Panel v-for="(project, i) in projects" :key="project.id" :index="i" as-child>
            <C.PanelGrid :with-bottom-border="i < projects.length - 1">
              <C.PanelContent>
                <small>{{ project.name }}</small>
                <h3>{{ project.tagline }}</h3>
                <p>{{ project.description }}</p>
                <a :href="project.exploreUrl" target="_blank" rel="noopener noreferrer"
                  >Explore {{ project.name }}<ArrowUpRight :size="15"
                /></a>
                <footer>
                  <span><Star :size="15" />{{ project.stars }} stars</span
                  ><span><Users :size="15" />{{ project.contributors }} contributors</span>
                </footer>
              </C.PanelContent>
              <slot name="image" :project="project" :index="i">
                <C.PanelImage
                  v-if="project.image"
                  :alt="project.name + ' terminal output'"
                  :src="project.image"
                />
                <div v-else class="cu-oss-terminal" :data-package="project.id">
                  <div>
                    <header><i /><i /><i />{{ project.name }} · terminal</header>
                    <pre><span>$</span> pnpm exec {{project.id}} --help

<strong>{{project.name}}</strong>
{{project.tagline}}

<span>→</span> {{project.exploreUrl}}</pre>
                  </div>
                </div>
              </slot>
            </C.PanelGrid>
          </S.Panel>
        </C.Panels></S.Content
      >
    </C.Container>
  </S.Root>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
