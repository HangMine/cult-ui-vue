# Illustration Comment Bubble · Cult UI Vue

Combine an author label, device icons and inline code in a review comment bubble.

Install illustration-comment-bubble.json to use the component in your own layout. Choose Include demo (illustration-comment-bubble-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/illustration-comment-bubble/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble-demo.json)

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
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble.json
```

`src/cult-ui/items/illustration-comment-bubble.ts`

Vite · `src/App.vue`

```ts
import { CommentBubble } from './cult-ui/items/illustration-comment-bubble'
```

```vue
<script setup lang="ts">
import { CommentBubble } from './cult-ui/items/illustration-comment-bubble'
</script>

<template>
  <CommentBubble user="Jane">Ready to ship?</CommentBubble>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { CommentBubble } from '~~/src/cult-ui/items/illustration-comment-bubble'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/illustration-comment-bubble`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { CommentBubble } from 'cult-ui-vue/illustration-comment-bubble'
import 'cult-ui-vue/styles/illustration-comment-bubble.css'
```

```vue
<script setup lang="ts">
import { CommentBubble } from 'cult-ui-vue/illustration-comment-bubble'
import 'cult-ui-vue/styles/illustration-comment-bubble.css'
</script>

<template>
  <CommentBubble user="Jane">Ready to ship?</CommentBubble>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/illustration-comment-bubble-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./illustration-comment-bubble-demo.json
```

`src/cult-ui/examples/illustration-comment-bubble.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import CommentBubbleDemo from './cult-ui/examples/illustration-comment-bubble.vue'
</script>

<template>
  <CommentBubbleDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import CommentBubbleDemo from '~~/src/cult-ui/examples/illustration-comment-bubble.vue'
</script>

<template>
  <CommentBubbleDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `CommentBubble`
- `user: string` (required)
- `color?: string`
- `deviceIcons?: ("phone" | "compass" | "desktop" | "chrome")[]`
- `imageUrl?: string`
- `#avatar`
- `#default`
- `#cursor`

### `Code`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { CommentBubble, Code } from './cult-ui/items/illustration-comment-bubble'
import { Cursor } from './cult-ui/items/illustration-cursor'
</script>
<template>
  <div style="width: min(100%, 350px); padding: 0 12px 32px">
    <CommentBubble user="Jane" color="#9266db" :device-icons="['desktop', 'chrome', 'phone']">
      Can we ship this behind <Code>beta</Code> first and roll out to everyone next week?
      <template #cursor
        ><Cursor name="Jane" color="#8041d7" side="right" style="right: 15%; bottom: -22px"
      /></template>
    </CommentBubble>
  </div>
</template>
```

## Component source · `illustration-comment-bubble.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { type Slot, type SlotsType, defineComponent, h, cloneVNode, type PropType } from 'vue'
import { icons } from '../shared/collab'
import CollabAvatar from './collab-avatar.vue'
import { part } from '../shared/primitive'
export const Code = part('Code', 'code', 'cu-comment-code')
export const CommentBubble = defineComponent({
  name: 'CommentBubble',
  slots: Object as SlotsType<{ avatar?: Slot; default?: Slot; cursor?: Slot }>,
  props: {
    user: { type: String, required: true },
    color: { type: String, default: '#3878ac' },
    deviceIcons: Array as PropType<Array<'phone' | 'compass' | 'desktop' | 'chrome'>>,
    imageUrl: String,
  },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'cu-comment', 'data-slot': 'collab-comment' }, [
        h('header', [
          slots.avatar?.() ??
            (p.imageUrl
              ? h('img', { src: p.imageUrl, alt: '', width: 24, height: 24 })
              : h(CollabAvatar, { name: p.user, color: p.color })),
          h('b', p.user),
          h(
            'div',
            p.deviceIcons?.map((v) => cloneVNode(icons[v], { key: v })),
          ),
        ]),
        h('div', { 'data-slot': 'collab-comment-content' }, slots.default?.()),
        slots.cursor?.(),
      ])
  },
})
export const CommentBubbleDemo = defineComponent({
  name: 'CommentBubbleDemo',
  setup() {
    return () =>
      h(
        CommentBubble,
        { user: 'Jane', color: '#7545bd', deviceIcons: ['desktop', 'chrome', 'phone'] },
        {
          default: () => [
            'Can we ship this behind ',
            h(Code, null, { default: () => 'beta' }),
            ' first and roll out to everyone next week?',
          ],
        },
      )
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
