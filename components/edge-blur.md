# Edge Blur · Cult UI Vue

Soften the top and bottom of a landscape with stacked blur layers and gradient masks.

Install edge-blur.json to use the component in your own layout. Choose Include demo (edge-blur-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/edge-blur/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/edge-blur.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/edge-blur-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/edge-blur.json
```

`src/cult-ui/items/edge-blur.ts`

Vite · `src/App.vue`

```ts
import { EdgeBlur } from './cult-ui/items/edge-blur'
```

```vue
<script setup lang="ts">
import { TopBlur, BottomBlur } from './cult-ui/items/edge-blur'
</script>

<template>
  <div style="position: relative; overflow: hidden">
    <div style="padding: 40px; font-size: 48px">Morning mist</div>
    <TopBlur contained :height="68" />
    <BottomBlur contained :height="68" />
  </div>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { EdgeBlur } from '~~/src/cult-ui/items/edge-blur'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/edge-blur`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { EdgeBlur } from 'cult-ui-vue/edge-blur'
import 'cult-ui-vue/styles/edge-blur.css'
```

```vue
<script setup lang="ts">
import { TopBlur, BottomBlur } from 'cult-ui-vue/edge-blur'
import 'cult-ui-vue/styles/edge-blur.css'
</script>

<template>
  <div style="position: relative; overflow: hidden">
    <div style="padding: 40px; font-size: 48px">Morning mist</div>
    <TopBlur contained :height="68" />
    <BottomBlur contained :height="68" />
  </div>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/edge-blur-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./edge-blur-demo.json
```

`src/cult-ui/examples/edge-blur.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import EdgeBlurDemo from './cult-ui/examples/edge-blur.vue'
</script>

<template>
  <EdgeBlurDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import EdgeBlurDemo from '~~/src/cult-ui/examples/edge-blur.vue'
</script>

<template>
  <EdgeBlurDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `EdgeBlur`
- `height?: number`
- `position?: "top" | "bottom"`
- `contained?: boolean`

### `TopBlur`
- `height?: number`
- `position?: "top" | "bottom"`
- `contained?: boolean`

### `BottomBlur`
- `height?: number`
- `position?: "top" | "bottom"`
- `contained?: boolean`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TopBlur, BottomBlur } from './cult-ui/items/edge-blur'
const art =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 358"><defs><linearGradient id="s" x2=".2" y2="1"><stop stop-color="#cbe0d4"/><stop offset="1" stop-color="#a6d5d7"/></linearGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="3" stitchTiles="stitch"/></filter></defs><path fill="url(#s)" d="M0 0h640v358H0z"/><circle cx="432" cy="130" r="80" fill="#fff2d8"/><path fill="#83aeac" d="M0 232Q79 134 144 172T280 186T425 156T640 142V360H0Z"/><path fill="#408b7e" d="M0 170C144 161 256 293 421 209S568 125 640 154V360H0Z"/><path fill="#184c53" d="M0 279C180 148 366 396 640 187V360H0Z"/><path filter="url(#n)" d="M0 0H640V358H0Z" opacity=".16" style="mix-blend-mode:multiply"/></svg>',
  )
</script>
<template>
  <div
    style="
      width: min(100%, 420px);
      display: grid;
      position: relative;
      border-radius: 14px;
      overflow: hidden;
    "
  >
    <img :src="art" alt="Mountain range" style="width: 100%" />
    <TopBlur contained :height="90" /><BottomBlur contained :height="92" />
  </div>
</template>
```

## Component source · `edge-blur.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { h, defineComponent, type PropType } from 'vue'
const layers = [1, 2, 3, 6, 12]
function makeEdge(name: string, initial: 'top' | 'bottom') {
  return defineComponent({
    name,
    props: {
      position: { type: String as PropType<'top' | 'bottom'>, default: initial },
      height: { type: Number, default: 75 },
      contained: Boolean,
    },
    setup(p) {
      return () => {
        const mask =
          'linear-gradient(to ' + (p.position === 'top' ? 'bottom' : 'top') + ',black,transparent)'
        return h(
          'div',
          {
            class: 'cu-edge-blur',
            'aria-hidden': true,
            style: {
              position: p.contained ? 'absolute' : 'fixed',
              height: p.height + 'px',
              [p.position]: 0,
            },
          },
          layers.map((n) => {
            const filter = 'blur(' + n + 'px)'
            return h('div', {
              key: n,
              class: 'cu-overlay',
              style: {
                backdropFilter: filter,
                WebkitBackdropFilter: filter,
                maskImage: mask,
                WebkitMaskImage: mask,
              },
            })
          }),
        )
      }
    },
  })
}
export const EdgeBlur = makeEdge('EdgeBlur', 'bottom')
export const TopBlur = makeEdge('TopBlur', 'top')
export const BottomBlur = makeEdge('BottomBlur', 'bottom')
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
