# Pixel Heading (Char) · Cult UI Vue

Cycle through pixel fonts one character at a time while keeping the title readable.

Install pixel-heading-character.json to use the component in your own layout. Choose Include demo (pixel-heading-character-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/pixel-heading-character/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character.json
```

`src/cult-ui/items/pixel-heading-character.ts`

Vite · `src/App.vue`

```ts
import { PixelHeadingCharacter } from './cult-ui/items/pixel-heading-character'
```

```vue
<script setup lang="ts">
import { PixelHeadingCharacter } from './cult-ui/items/pixel-heading-character'
</script>
<template>
  <PixelHeadingCharacter
    as="h2"
    mode="multi"
    :auto-play="true"
    show-label
    prefix="✺ "
    :cycle-interval="360"
    text="Cult UI Vue"
  />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PixelHeadingCharacter } from '~~/src/cult-ui/items/pixel-heading-character'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/pixel-heading-character`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PixelHeadingCharacter } from 'cult-ui-vue/pixel-heading-character'
import 'cult-ui-vue/styles/pixel-heading-character.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/pixel-heading-character.css'
import { PixelHeadingCharacter } from 'cult-ui-vue/pixel-heading-character'
</script>
<template>
  <PixelHeadingCharacter
    as="h2"
    mode="multi"
    :auto-play="true"
    show-label
    prefix="✺ "
    :cycle-interval="360"
    text="Cult UI Vue"
  />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/pixel-heading-character-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./pixel-heading-character-demo.json
```

`src/cult-ui/examples/pixel-heading-character.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PixelHeadingCharacterDemo from './cult-ui/examples/pixel-heading-character.vue'
</script>

<template>
  <PixelHeadingCharacterDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PixelHeadingCharacterDemo from '~~/src/cult-ui/examples/pixel-heading-character.vue'
</script>

<template>
  <PixelHeadingCharacterDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PixelHeadingCharacter`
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

### `PixelHeading`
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
import { PixelHeadingCharacter } from './cult-ui/items/pixel-heading-character'
</script>
<template>
  <PixelHeadingCharacter
    as="h2"
    mode="multi"
    :auto-play="true"
    show-label
    prefix="✺ "
    :cycle-interval="360"
    text="Cult UI Vue"
  />
</template>
```

## Component source · `pixel-heading-character.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { makeHeading } from '../shared/pixel'
export const PixelHeadingCharacter = makeHeading(true)
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
