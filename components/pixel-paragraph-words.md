# Pixel Paragraph · Cult UI Vue

Pick a few words in a sentence and give them a pixel font while the rest stays plain.

Install pixel-paragraph-words.json to use the component in your own layout. Choose Include demo (pixel-paragraph-words-demo.json) to get the Vue example and its dependencies too.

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

```vue
<script setup lang="ts">
import { PixelParagraph } from './cult-ui/items/pixel-paragraph-words'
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

Nuxt 4 · `app/app.vue`

```ts
import { PixelParagraph } from '~~/src/cult-ui/items/pixel-paragraph-words'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-paragraph-words`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PixelParagraph } from 'cult-ui-vue/pixel-paragraph-words'
import 'cult-ui-vue/styles/pixel-paragraph-words.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/pixel-paragraph-words.css'
import { PixelParagraph } from 'cult-ui-vue/pixel-paragraph-words'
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PixelParagraphDemo from './cult-ui/examples/pixel-paragraph-words.vue'
</script>

<template>
  <PixelParagraphDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PixelParagraphDemo from '~~/src/cult-ui/examples/pixel-paragraph-words.vue'
</script>

<template>
  <PixelParagraphDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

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

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { PixelParagraph } from './cult-ui/items/pixel-paragraph-words'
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
