# Text Animate · Cult UI Vue

Choose an entrance effect and replay the animation one character at a time.

Install text-animate.json to use the component in your own layout. Choose Include demo (text-animate-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/text-animate/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/text-animate.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/text-animate-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-animate.json
```

`src/cult-ui/items/text-animate.ts`

Vite · `src/App.vue`

```ts
import { TextAnimate } from './cult-ui/items/text-animate'
```

```vue
<script setup lang="ts">
import { TextAnimate } from './cult-ui/items/text-animate'
</script>

<template>
  <TextAnimate text="Hello, Vue." type="whipInUp" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TextAnimate } from '~~/src/cult-ui/items/text-animate'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/text-animate`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TextAnimate } from 'cult-ui-vue/text-animate'
import 'cult-ui-vue/styles/text-animate.css'
```

```vue
<script setup lang="ts">
import { TextAnimate } from 'cult-ui-vue/text-animate'
import 'cult-ui-vue/styles/text-animate.css'
</script>

<template>
  <TextAnimate text="Hello, Vue." type="whipInUp" />
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/text-animate-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./text-animate-demo.json
```

`src/cult-ui/examples/text-animate.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TextAnimateDemo from './cult-ui/examples/text-animate.vue'
</script>

<template>
  <TextAnimateDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TextAnimateDemo from '~~/src/cult-ui/examples/text-animate.vue'
</script>

<template>
  <TextAnimateDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TextAnimate`
- `text: string` (required)
- `type?: AnimationType`
- `delay?: number`
- `duration?: number`
- `as?: string`
- `className?: string`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TextAnimate } from './cult-ui/items/text-animate'
import { ref } from 'vue'
const effects = [
  'fadeIn',
  'fadeInUp',
  'popIn',
  'shiftInUp',
  'rollIn',
  'whipIn',
  'whipInUp',
  'calmInUp',
] as const
const mode = ref<(typeof effects)[number]>('whipInUp'),
  replay = ref(0)
</script>
<template>
  <div style="display: grid; gap: 24px; justify-items: center; text-align: center">
    <TextAnimate text="Hello, Vue." :type="mode" :key="replay" />
    <div class="cu-inline">
      <select aria-label="Animation" class="cu-action cu-subtle" v-model="mode">
        <option v-for="effect in effects" :key="effect">{{ effect }}</option></select
      ><button class="cu-action" @click="replay++">Replay</button>
    </div>
  </div>
</template>
```

## Component source · `text-animate.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { splitGraphemes } from '../shared/text'
type AnimationType =
  'fadeIn' | 'fadeInUp' | 'popIn' | 'shiftInUp' | 'rollIn' | 'whipIn' | 'whipInUp' | 'calmInUp'
const p = withDefaults(
  defineProps<{
    text: string
    type?: AnimationType
    delay?: number
    duration?: number
    as?: string
    className?: string
  }>(),
  { as: 'h2', type: 'whipInUp', delay: 0 },
)
const timings = {
  fadeIn: [0.5, 0.05],
  fadeInUp: [0.5, 0.1],
  popIn: [0.45, 0.05],
  shiftInUp: [0.55, 0.01],
  rollIn: [0.65, 0.025],
  whipIn: [0.45, 0.025],
  whipInUp: [0.75, 0.01],
  calmInUp: [0.75, 0.01],
} as const
const tokens = computed(() => {
  const [time, stagger] = timings[p.type]
  let offset = 0,
    word = 0
  return p.text.split(/(\s+)/).map((token, index) => {
    if (index % 2) return { space: token }
    const start = ['whipIn', 'rollIn'].includes(p.type) ? word * 0.13 : offset * stagger
    const letters = splitGraphemes(token).map((letter, i) => ({
      letter,
      delay: p.delay + start + i * stagger + 's',
      duration: (p.duration ?? time) + 's',
    }))
    offset += letters.length
    word++
    return { letters }
  })
})
</script>
<template>
  <component
    :is="as"
    class="cu-text-animate"
    :class="className"
    :aria-label="text"
    :data-effect="type"
    :key="type + text"
    ><template v-for="(token, i) in tokens" :key="i"
      ><span v-if="token.space" aria-hidden="true">{{ token.space }}</span
      ><span v-else aria-hidden="true" class="cu-word"
        ><span
          v-for="(glyph, j) in token.letters"
          :key="j"
          :style="{ animationDelay: glyph.delay, animationDuration: glyph.duration }"
          >{{ glyph.letter }}</span
        ></span
      ></template
    ></component
  >
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
