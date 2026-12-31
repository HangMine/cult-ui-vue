# Folded Card · Cult UI Vue

Build a team chat preview with a folded paper corner, a grid and message bubbles.

Install folded-card.json to use the component in your own layout. Choose Include demo (folded-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/folded-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/folded-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/folded-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/folded-card.json
```

`src/cult-ui/items/folded-card.ts`

Vite · `src/App.vue`

```ts
import { FoldedCard } from './cult-ui/items/folded-card'
```

```vue
<script setup lang="ts">
import {
  FoldedCard,
  FoldedCardFold,
  FoldedCardPreview,
  FoldedCardGrid,
  FoldedCardFooter,
  FoldedCardTitle,
} from './cult-ui/items/folded-card'
</script>

<template>
  <FoldedCard>
    <FoldedCardFold />
    <FoldedCardPreview><FoldedCardGrid :rows="5" :columns="7" /></FoldedCardPreview>
    <FoldedCardFooter><FoldedCardTitle>Activity</FoldedCardTitle></FoldedCardFooter>
  </FoldedCard>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { FoldedCard } from '~~/src/cult-ui/items/folded-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/folded-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { FoldedCard } from 'cult-ui-vue/folded-card'
import 'cult-ui-vue/styles/folded-card.css'
```

```vue
<script setup lang="ts">
import {
  FoldedCard,
  FoldedCardFold,
  FoldedCardPreview,
  FoldedCardGrid,
  FoldedCardFooter,
  FoldedCardTitle,
} from 'cult-ui-vue/folded-card'
import 'cult-ui-vue/styles/folded-card.css'
</script>

<template>
  <FoldedCard>
    <FoldedCardFold />
    <FoldedCardPreview><FoldedCardGrid :rows="5" :columns="7" /></FoldedCardPreview>
    <FoldedCardFooter><FoldedCardTitle>Activity</FoldedCardTitle></FoldedCardFooter>
  </FoldedCard>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/folded-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./folded-card-demo.json
```

`src/cult-ui/examples/folded-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import FoldedCardDemo from './cult-ui/examples/folded-card.vue'
</script>

<template>
  <FoldedCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import FoldedCardDemo from '~~/src/cult-ui/examples/folded-card.vue'
</script>

<template>
  <FoldedCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `FoldedCard`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardFold`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardLink`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardBorder`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardPreview`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardGrid`
- `rows?: number`
- `columns?: number`

### `FoldedCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardHeading`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardBadge`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `FoldedCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `ChatTail`
- `isLight?: boolean`
- `side?: "right" | "left"`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { FoldedCard, FoldedCardFold, FoldedCardBorder, FoldedCardPreview, FoldedCardGrid, FoldedCardFooter, FoldedCardHeading, FoldedCardTitle, FoldedCardBadge, FoldedCardDescription } from './cult-ui/items/folded-card'
import { CheckCheck } from '@lucide/vue'
</script>
<template>
  <FoldedCard style="width: min(100%, 340px)">
    <FoldedCardFold /><FoldedCardBorder />
    <FoldedCardPreview>
      <FoldedCardGrid :rows="5" :columns="7" />
      <div class="thread">
        <span>Ready to ship?</span><span>All checks passed <CheckCheck :size="15" /></span>
      </div>
    </FoldedCardPreview>
    <FoldedCardFooter
      ><FoldedCardHeading
        ><FoldedCardTitle>Team chat</FoldedCardTitle
        ><FoldedCardBadge>New</FoldedCardBadge></FoldedCardHeading
      >
      <FoldedCardDescription>Keep everyone in the loop.</FoldedCardDescription></FoldedCardFooter
    >
  </FoldedCard>
</template>
<style scoped>
.thread {
  display: grid;
  position: relative;
  justify-items: start;
  gap: 12px;
  width: 80%;
}
.thread span {
  background: var(--cu-surface);
  color: var(--cu-ink);
  padding: 10px 14px;
  border-radius: 18px 18px 18px 3px;
  font-size: 13px;
  box-shadow: var(--cu-shadow);
}
.thread span + span {
  justify-self: end;
  color: white;
  background: #346de9;
  display: flex;
  gap: 6px;
  align-items: center;
  border-radius: 18px 18px 3px 18px;
}
</style>
```

## Component source · `folded-card.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { defineComponent, h, type PropType } from 'vue'
import { part } from '../shared/primitive'
export const FoldedCard = part('FoldedCard', 'article', 'cu-folded')
export const FoldedCardFold = part('FoldedCardFold', 'div', 'cu-fold')
export const FoldedCardLink = part('FoldedCardLink', 'a', 'cu-folded cu-fold-link')
export const FoldedCardBorder = part('FoldedCardBorder', 'div', 'cu-fold-border')
export const FoldedCardPreview = part('FoldedCardPreview', 'div', 'cu-fold-preview')
export const FoldedCardFooter = part('FoldedCardFooter', 'footer', 'cu-fold-footer')
export const FoldedCardHeading = part('FoldedCardHeading', 'div', 'cu-fold-heading')
export const FoldedCardTitle = part('FoldedCardTitle', 'h3', 'cu-card-title')
export const FoldedCardBadge = part('FoldedCardBadge', 'span', 'cu-fold-badge')
export const FoldedCardDescription = part('FoldedCardDescription', 'p', 'cu-card-description')
export const FoldedCardGrid = defineComponent({
  name: 'FoldedCardGrid',
  props: { rows: { type: Number, default: 4 }, columns: { type: Number, default: 4 } },
  setup(p) {
    return () =>
      h('div', { class: 'cu-fold-grid', 'aria-hidden': true }, [
        ...Array.from({ length: Math.max(0, p.rows - 1) }, (_, i) =>
          h('i', { style: { top: (100 * (i + 1)) / p.rows + '%' } }),
        ),
        ...Array.from({ length: Math.max(0, p.columns - 1) }, (_, i) =>
          h('b', { style: { left: (100 * (i + 1)) / p.columns + '%' } }),
        ),
      ])
  },
})
export const ChatTail = defineComponent({
  name: 'ChatTail',
  props: { isLight: { type: Boolean, default: true }, side: String as PropType<'left' | 'right'> },
  setup(p) {
    return () =>
      h(
        'svg',
        { class: 'cu-chat-tail', 'aria-hidden': true, width: 24, height: 24, viewBox: '0 0 24 24' },
        [
          h('path', {
            d: 'M20 0v21c-5 1-12 0-18-2 8-2 10-7 10-19',
            fill: p.isLight ? 'var(--cu-surface)' : 'var(--cu-muted)',
            stroke: 'var(--cu-line)',
            transform: p.side === 'right' ? 'translate(24 0) scale(-1 1)' : undefined,
          }),
        ],
      )
  },
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
