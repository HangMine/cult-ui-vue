# Speech Bubble · Cult UI Vue

Place a short message in a speech bubble using the default slot.

Install speech-bubble.json to use the component in your own layout. Choose Include demo (speech-bubble-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/speech-bubble/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/speech-bubble.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/speech-bubble-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/speech-bubble.json
```

`src/cult-ui/items/speech-bubble.ts`

Vite · `src/App.vue`

```ts
import { SpeechBubble } from './cult-ui/items/speech-bubble'
```

```vue
<script setup lang="ts">
import { SpeechBubble } from './cult-ui/items/speech-bubble'
</script>
<template>
  <SpeechBubble>Made with Vue</SpeechBubble>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { SpeechBubble } from '~~/src/cult-ui/items/speech-bubble'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/speech-bubble`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { SpeechBubble } from 'cult-ui-vue/speech-bubble'
import 'cult-ui-vue/styles/speech-bubble.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/speech-bubble.css'
import { SpeechBubble } from 'cult-ui-vue/speech-bubble'
</script>
<template>
  <SpeechBubble>Made with Vue</SpeechBubble>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/speech-bubble-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./speech-bubble-demo.json
```

`src/cult-ui/examples/speech-bubble.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import SpeechBubbleDemo from './cult-ui/examples/speech-bubble.vue'
</script>

<template>
  <SpeechBubbleDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import SpeechBubbleDemo from '~~/src/cult-ui/examples/speech-bubble.vue'
</script>

<template>
  <SpeechBubbleDemo />
</template>
```

These demos provide UI and local interactions. Connect your own services in the host app.

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `SpeechBubble`
- `showCursor?: boolean`

### `SpeechBubbleRoot`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `SpeechBubbleBody`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `SpeechBubbleText`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `SpeechBubbleCursor`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { SpeechBubble } from './cult-ui/items/speech-bubble'
</script>
<template>
  <SpeechBubble>Made with Vue</SpeechBubble>
</template>
```

## Component source · `speech-bubble.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { h, defineComponent } from 'vue'
import { part } from '../shared/primitive'
export const SpeechBubbleRoot = part('SpeechBubbleRoot', 'div', 'cu-speech-root')
export const SpeechBubbleBody = part('SpeechBubbleBody', 'div', 'cu-speech-body')
export const SpeechBubbleText = part('SpeechBubbleText', 'h1', 'cu-speech-text')
export const SpeechBubbleCursor = part('SpeechBubbleCursor', 'span', 'cu-speech-cursor', {
  'aria-hidden': true,
})
export const SpeechBubbleTail = defineComponent({
  name: 'SpeechBubbleTail',
  setup: () => () =>
    h(
      'svg',
      { class: 'cu-speech-tail', 'aria-hidden': true, viewBox: '0 0 53 45', width: 53, height: 45 },
      [
        h('path', {
          fill: 'currentColor',
          d: 'M44 0H0V0C0 24.8528 20.1472 45 45 45H53V45C47.1396 36.535 44 26.4842 44 16.1886V0Z',
        }),
      ],
    ),
})
export const SpeechBubble = defineComponent({
  name: 'SpeechBubble',
  props: { showCursor: { type: Boolean, default: true } },
  setup(p, { slots }) {
    return () =>
      h(SpeechBubbleRoot, null, {
        default: () =>
          h(SpeechBubbleBody, null, {
            default: () => [
              h(SpeechBubbleTail),
              h(SpeechBubbleText, null, slots),
              p.showCursor ? h(SpeechBubbleCursor) : null,
            ],
          }),
      })
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
