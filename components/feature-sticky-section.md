# Feature Sticky Section · Cult UI Vue

Scroll through open source projects and follow the active section in a sticky navigation list.

Install feature-sticky-section.json to use the component in your own layout. Choose Include demo (feature-sticky-section-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/feature-sticky-section/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/feature-sticky-section.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/feature-sticky-section-demo.json)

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/feature-sticky-section`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/feature-sticky-section-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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
- `index: number` (required)
- `asChild?: boolean`

### `StickySection.Trigger`
- `index: number` (required)
- `asChild?: boolean`
- `#default { active }`

### `StickySection.Content`
- `asChild?: boolean`

### `StickySection.Panel`
- `index: number` (required)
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
- `src: string` (required)
- `alt: string` (required)

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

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

## Component source · `feature-sticky-section.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
