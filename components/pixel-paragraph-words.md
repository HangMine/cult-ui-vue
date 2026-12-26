# Pixel Paragraph · Cult UI Vue

Pick a few words in a sentence and give them a pixel font while the rest stays plain.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/pixel-paragraph-words/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words.json
```

`src/cult-ui/items/pixel-paragraph-words.ts`

Vite · `src/App.vue`

```ts
import { PixelParagraph } from './cult-ui/items/pixel-paragraph-words'
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelParagraph } from '~~/src/cult-ui/items/pixel-paragraph-words'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-paragraph-words`

### Package archive

Save [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { PixelParagraph } from 'cult-ui-vue/pixel-paragraph-words'
import 'cult-ui-vue/styles/pixel-paragraph-words.css'
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-paragraph-words-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./pixel-paragraph-words-demo.json
```

`src/cult-ui/examples/pixel-paragraph-words.vue`

## API

### `PixelParagraph`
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
import { PixelParagraph } from 'cult-ui-vue'
</script>
<template>
  <PixelParagraph
    text="Build something playful with Vue and a few pixels."
    :pixel-words="['playful', 'Vue', 'pixels']"
    font="grid"
    style="
      max-width: 20ch;
      font-size: clamp(24px, 4vw, 38px);
      letter-spacing: -0.035em;
      line-height: 1.2;
      margin: 0;
    "
  />
</template>
```

## Component source · `pixel-paragraph-words.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { makeParagraph } from '../shared/pixel'
export const PixelParagraph = makeParagraph(false)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
