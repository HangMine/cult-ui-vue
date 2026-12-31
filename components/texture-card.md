# Texture Card · Cult UI Vue

Respond to a design review invitation on a textured card with attendee avatars.

Install texture-card.json to use the component in your own layout. Choose Include demo (texture-card-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/texture-card/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/texture-card.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/texture-card-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-card.json
```

`src/cult-ui/items/texture-card.ts`

Vite · `src/App.vue`

```ts
import { TextureCard } from './cult-ui/items/texture-card'
```

```vue
<script setup lang="ts">
import {
  TextureCardStyled,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardContent,
} from './cult-ui/items/texture-card'
</script>

<template>
  <TextureCardStyled>
    <TextureCardHeader><TextureCardTitle>Design review</TextureCardTitle></TextureCardHeader>
    <TextureCardContent>Friday at 10:30</TextureCardContent>
  </TextureCardStyled>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextureCard } from '~~/src/cult-ui/items/texture-card'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/texture-card`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextureCard } from 'cult-ui-vue/texture-card'
import 'cult-ui-vue/styles/texture-card.css'
```

```vue
<script setup lang="ts">
import {
  TextureCardStyled,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardContent,
} from 'cult-ui-vue/texture-card'
import 'cult-ui-vue/styles/texture-card.css'
</script>

<template>
  <TextureCardStyled>
    <TextureCardHeader><TextureCardTitle>Design review</TextureCardTitle></TextureCardHeader>
    <TextureCardContent>Friday at 10:30</TextureCardContent>
  </TextureCardStyled>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `reka-ui@^2.12.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/texture-card-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./texture-card-demo.json
```

`src/cult-ui/examples/texture-card.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextureCardDemo from './cult-ui/examples/texture-card.vue'
</script>

<template>
  <TextureCardDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextureCardDemo from '~~/src/cult-ui/examples/texture-card.vue'
</script>

<template>
  <TextureCardDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextureCard`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardStyled`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardContent`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureCardFooter`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `TextureSeparator`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TextureCardStyled, TextureCardHeader, TextureCardTitle, TextureCardDescription, TextureSeparator, TextureCardContent, TextureCardFooter } from './cult-ui/items/texture-card'
import { TextureButton } from './cult-ui/items/texture-button'
import { Check } from '@lucide/vue'
import { ref } from 'vue'
const response = ref('')
</script>
<template>
  <TextureCardStyled style="width: min(100%, 328px)">
    <TextureCardHeader
      ><TextureCardTitle>Design review</TextureCardTitle
      ><TextureCardDescription>Friday · 10:30 – 11:00 AM</TextureCardDescription></TextureCardHeader
    >
    <TextureSeparator />
    <TextureCardContent
      ><div class="people">
        <span v-for="person in ['J', 'M', 'K']" :key="person">{{ person }}</span><small
          >+4 invited</small
        >
      </div></TextureCardContent
    >
    <TextureCardFooter
      ><TextureButton
        variant="secondary"
        size="sm"
        :aria-pressed="response === 'Declined'"
        @click="response = 'Declined'"
        >{{ response === 'Declined' ? 'Declined' : 'Decline' }}</TextureButton
      ><TextureButton size="sm" :aria-pressed="response === 'Accepted'" @click="response = 'Accepted'"
        ><Check :size="14" />{{ response === 'Accepted' ? 'Accepted' : 'Accept' }}</TextureButton
      ></TextureCardFooter
    >
  </TextureCardStyled>
</template>
<style scoped>
.people {
  display: flex;
  align-items: center;
  padding: 2px 0;
}
.people span {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 650;
  border: 2px solid var(--cu-surface);
  background: #b3ecd8;
  color: #194c47;
}
.people span + span {
  margin-left: -7px;
  background: #ffcfab;
  color: #6c362b;
}
.people span:nth-child(3) {
  background: #c4bafe;
  color: #513791;
}
.people small {
  margin-left: 10px;
  color: var(--cu-dim);
}
</style>
```

## Component source · `texture-card.ts`

This is the primary implementation. The source JSON includes related styles and local imports.

```ts
import { part } from '../shared/primitive'
export const TextureCard = part('TextureCard', 'article', 'cu-texture-card')
export const TextureCardStyled = part(
  'TextureCardStyled',
  'article',
  'cu-texture-card cu-texture-styled',
)
export const TextureCardHeader = part('TextureCardHeader', 'header', 'cu-card-header')
export const TextureCardTitle = part('TextureCardTitle', 'h3', 'cu-card-title')
export const TextureCardDescription = part('TextureCardDescription', 'p', 'cu-card-description')
export const TextureCardContent = part('TextureCardContent', 'div', 'cu-card-content')
export const TextureCardFooter = part('TextureCardFooter', 'footer', 'cu-card-footer')
export const TextureSeparator = part('TextureSeparator', 'div', 'cu-texture-separator', {
  role: 'separator',
})
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
