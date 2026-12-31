# Pixel Paragraph Inv · Cult UI Vue

Mix a circular pixel font with selected words in monospace to vary the rhythm of a paragraph.

Install pixel-paragraph-words-inverse.json to use the component in your own layout. Choose Include demo (pixel-paragraph-words-inverse-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/pixel-paragraph-words-inverse/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse.json
```

`src/cult-ui/items/pixel-paragraph-words-inverse.ts`

Vite · `src/App.vue`

```ts
import { PixelParagraphInverse } from './cult-ui/items/pixel-paragraph-words-inverse'
```

```vue
<script setup lang="ts">
import { PixelParagraphInverse } from './cult-ui/items/pixel-paragraph-words-inverse'
</script>
<template>
  <PixelParagraphInverse
    text="A different rhythm for every word."
    :plain-words="['rhythm', 'word']"
    pixel-font="circle"
    plain-font="mono"
    style="max-width: 18ch; font-size: clamp(24px, 4vw, 38px); line-height: 1.2; margin: 0"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelParagraphInverse } from '~~/src/cult-ui/items/pixel-paragraph-words-inverse'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-paragraph-words-inverse`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PixelParagraphInverse } from 'cult-ui-vue/pixel-paragraph-words-inverse'
import 'cult-ui-vue/styles/pixel-paragraph-words-inverse.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/pixel-paragraph-words-inverse.css'
import { PixelParagraphInverse } from 'cult-ui-vue/pixel-paragraph-words-inverse'
</script>
<template>
  <PixelParagraphInverse
    text="A different rhythm for every word."
    :plain-words="['rhythm', 'word']"
    pixel-font="circle"
    plain-font="mono"
    style="max-width: 18ch; font-size: clamp(24px, 4vw, 38px); line-height: 1.2; margin: 0"
  />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-inverse-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./pixel-paragraph-words-inverse-demo.json
```

`src/cult-ui/examples/pixel-paragraph-words-inverse.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PixelParagraphInverseDemo from './cult-ui/examples/pixel-paragraph-words-inverse.vue'
</script>

<template>
  <PixelParagraphInverseDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PixelParagraphInverseDemo from '~~/src/cult-ui/examples/pixel-paragraph-words-inverse.vue'
</script>

<template>
  <PixelParagraphInverseDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PixelParagraphInverse`
- `text: string` (required)
- `as?: "div" | "p" | "span"`
- `className?: string`
- `pixelWords?: string[]`
- `plainWords?: string[]`
- `pixelFont?: "line" | "circle" | "triangle" | "square" | "grid"`
- `font?: "line" | "circle" | "triangle" | "square" | "grid"`
- `plainFont?: "mono" | "sans"`
- `pixelWordClassName?: string`
- `plainWordClassName?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { PixelParagraphInverse } from './cult-ui/items/pixel-paragraph-words-inverse'
</script>
<template>
  <PixelParagraphInverse
    text="A different rhythm for every word."
    :plain-words="['rhythm', 'word']"
    pixel-font="circle"
    plain-font="mono"
    style="max-width: 18ch; font-size: clamp(24px, 4vw, 38px); line-height: 1.2; margin: 0"
  />
</template>
```

## Component source · `pixel-paragraph-words-inverse.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { makeParagraph } from '../shared/pixel'
export const PixelParagraphInverse = makeParagraph(true)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
