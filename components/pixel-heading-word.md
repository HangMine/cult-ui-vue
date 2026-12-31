# Pixel Heading (Word) · Cult UI Vue

Hover over a headline to switch the entire word from square pixels to circular dots.

Install pixel-heading-word.json to use the component in your own layout. Choose Include demo (pixel-heading-word-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/pixel-heading-word/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word.json
```

`src/cult-ui/items/pixel-heading-word.ts`

Vite · `src/App.vue`

```ts
import { PixelHeadingWord } from './cult-ui/items/pixel-heading-word'
```

```vue
<script setup lang="ts">
import { PixelHeadingWord } from './cult-ui/items/pixel-heading-word'
</script>
<template>
  <PixelHeadingWord as="h2" initial-font="square" hover-font="circle" show-label
    >Hover me</PixelHeadingWord
  >
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelHeadingWord } from '~~/src/cult-ui/items/pixel-heading-word'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-heading-word`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PixelHeadingWord } from 'cult-ui-vue/pixel-heading-word'
import 'cult-ui-vue/styles/pixel-heading-word.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/pixel-heading-word.css'
import { PixelHeadingWord } from 'cult-ui-vue/pixel-heading-word'
</script>
<template>
  <PixelHeadingWord as="h2" initial-font="square" hover-font="circle" show-label
    >Hover me</PixelHeadingWord
  >
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-word-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./pixel-heading-word-demo.json
```

`src/cult-ui/examples/pixel-heading-word.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PixelHeadingWordDemo from './cult-ui/examples/pixel-heading-word.vue'
</script>

<template>
  <PixelHeadingWordDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PixelHeadingWordDemo from '~~/src/cult-ui/examples/pixel-heading-word.vue'
</script>

<template>
  <PixelHeadingWordDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PixelHeadingWord`
- `mode?: PixelHeadingMode`
- `as?: "h2" | "h3" | "h1" | "h4" | "h5" | "h6"`
- `autoPlay?: boolean`
- `showLabel?: boolean`
- `disableCycling?: boolean`
- `disableHover?: boolean`
- `cycleInterval?: number`
- `defaultFontIndex?: number`
- `staggerDelay?: number`
- `prefixFont?: "none" | "line" | "circle" | "triangle" | "square" | "grid"`
- `text?: string`
- `prefix?: string`
- `className?: string`
- `initialFont?: "line" | "circle" | "triangle" | "square" | "grid"`
- `hoverFont?: "line" | "circle" | "triangle" | "square" | "grid"`
- `isolate?: Record<string, string>`
- `@fontIndexChange (...args: any[]) => void`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { PixelHeadingWord } from './cult-ui/items/pixel-heading-word'
</script>
<template>
  <PixelHeadingWord as="h2" initial-font="square" hover-font="circle" show-label
    >Hover me</PixelHeadingWord
  >
</template>
```

## Component source · `pixel-heading-word.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { makeHeading } from '../shared/pixel'
export { PIXEL_FONTS } from '../shared/pixel'
export const PixelHeadingWord = makeHeading(false)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
