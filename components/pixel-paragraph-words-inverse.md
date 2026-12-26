# Pixel Paragraph Inv · Cult UI Vue

Mix a circular pixel font with selected words in monospace to vary the rhythm of a paragraph.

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

Nuxt 4 · `app/app.vue`

```ts
import { PixelParagraphInverse } from '~~/src/cult-ui/items/pixel-paragraph-words-inverse'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-paragraph-words-inverse`

### Package archive

Save [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { PixelParagraphInverse } from 'cult-ui-vue/pixel-paragraph-words-inverse'
import 'cult-ui-vue/styles/pixel-paragraph-words-inverse.css'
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

This example uses package imports. The CLI demo uses relative imports instead.

```vue
<script setup lang="ts">
import { PixelParagraphInverse } from 'cult-ui-vue'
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
