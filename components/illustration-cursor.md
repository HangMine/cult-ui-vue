# Illustration Cursor · Cult UI Vue

Show several named cursors in one workspace to illustrate a collaborative editing session.

Install illustration-cursor.json to use the component in your own layout. Choose Include demo (illustration-cursor-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/illustration-cursor/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-cursor.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/illustration-cursor-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-cursor.json
```

`src/cult-ui/items/illustration-cursor.ts`

Vite · `src/App.vue`

```ts
import { Cursor } from './cult-ui/items/illustration-cursor'
```

```vue
<script setup lang="ts">
import { CursorDemo } from './cult-ui/items/illustration-cursor'
</script>
<template>
  <CursorDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { Cursor } from '~~/src/cult-ui/items/illustration-cursor'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/illustration-cursor`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { Cursor } from 'cult-ui-vue/illustration-cursor'
import 'cult-ui-vue/styles/illustration-cursor.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/illustration-cursor.css'
import { CursorDemo } from 'cult-ui-vue/illustration-cursor'
</script>
<template>
  <CursorDemo />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-cursor-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./illustration-cursor-demo.json
```

`src/cult-ui/examples/illustration-cursor.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CursorDemo from './cult-ui/examples/illustration-cursor.vue'
</script>

<template>
  <CursorDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CursorDemo from '~~/src/cult-ui/examples/illustration-cursor.vue'
</script>

<template>
  <CursorDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `Cursor`
- `color: string` (required)
- `name: string` (required)
- `side?: CursorSide`
- `delay?: boolean`

### `CursorSvg`
- `flip?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CursorDemo } from './cult-ui/items/illustration-cursor'
</script>
<template>
  <CursorDemo />
</template>
```

## Component source · `illustration-cursor.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { defineComponent, h, ref, type PropType } from 'vue'
import { CursorSvg, makeCursors, type CursorSide } from '../shared/cursor'
import { useFrame } from '../shared/motion'
export { CursorSvg }
export const Cursor = defineComponent({
  name: 'Cursor',
  props: {
    name: { type: String, required: true },
    color: { type: String, required: true },
    side: { type: String as PropType<CursorSide>, default: 'right' },
    delay: Boolean,
  },
  setup(p) {
    const float = ref<HTMLElement | null>(null)
    const phase = [...p.name].reduce((sum, v) => sum + v.charCodeAt(0), 0)
    useFrame(float, (ms) => {
      if (!float.value) return
      const t = ms / 1000
      const dx = Math.sin(t * 0.77 + phase) * 6 + Math.sin(t * 1.31 + phase * 0.5) * 1.6
      const dy = Math.sin(t * 0.91 + phase * 0.8) * 4 + Math.cos(t * 1.08 + phase * 0.7)
      float.value.style.transform = 'translate(' + dx + 'px,' + dy + 'px)'
    })
    return () =>
      h(
        'span',
        {
          class: 'cu-illus-cursor',
          'data-slot': 'collab-cursor',
          'data-side': p.side,
          style: { color: p.color, animationDelay: p.delay ? '.8s' : '0s' },
        },
        [
          h('span', { ref: float }, [
            h(CursorSvg, { flip: p.side === 'right' }),
            h('b', { style: { backgroundColor: p.color } }, p.name),
          ]),
        ],
      )
  },
})
export const CursorDemo = defineComponent({
  name: 'CursorDemo',
  setup() {
    const cursors = makeCursors()
    return () =>
      h(
        'div',
        { class: 'cu-cursor-demo' },
        cursors.map((v) => h(Cursor, { ...v, key: v.name })),
      )
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
