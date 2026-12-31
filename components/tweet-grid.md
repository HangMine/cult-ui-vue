# Tweet Grid · Cult UI Vue

Render local posts as a three-column masonry grid without an embedded social media script.

Install tweet-grid.json to use the component in your own layout. Choose Include demo (tweet-grid-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/tweet-grid/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/tweet-grid.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/tweet-grid-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/tweet-grid.json
```

`src/cult-ui/items/tweet-grid.ts`

Vite · `src/App.vue`

```ts
import { TweetGrid } from './cult-ui/items/tweet-grid'
```

```vue
<script setup lang="ts">
import { TweetGrid } from './cult-ui/items/tweet-grid'
const tweets = [
  {id: 'a', name: 'Alex', handle: 'alex_demo', text: 'A good example runs on its own.'},
  {id: 'b', name: 'Sam', handle: 'sam_demo', text: 'I tried it in Nuxt.'},
]
</script>

<template>
  <TweetGrid :tweets="tweets" :columns="2" spacing="md" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { TweetGrid } from '~~/src/cult-ui/items/tweet-grid'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/tweet-grid`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { TweetGrid } from 'cult-ui-vue/tweet-grid'
import 'cult-ui-vue/styles/tweet-grid.css'
```

```vue
<script setup lang="ts">
import { TweetGrid } from 'cult-ui-vue/tweet-grid'
import 'cult-ui-vue/styles/tweet-grid.css'
const tweets = [
  {id: 'a', name: 'Alex', handle: 'alex_demo', text: 'A good example runs on its own.'},
  {id: 'b', name: 'Sam', handle: 'sam_demo', text: 'I tried it in Nuxt.'},
]
</script>

<template>
  <TweetGrid :tweets="tweets" :columns="2" spacing="md" />
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/tweet-grid-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./tweet-grid-demo.json
```

`src/cult-ui/examples/tweet-grid.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import TweetGridDemo from './cult-ui/examples/tweet-grid.vue'
</script>

<template>
  <TweetGridDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import TweetGridDemo from '~~/src/cult-ui/examples/tweet-grid.vue'
</script>

<template>
  <TweetGridDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TweetGrid`
- `tweets: (string | TweetItem)[]` (required)
- `columns?: 1 | 2 | 3 | 4 | 5`
- `spacing?: "md" | "sm" | "lg"`
- `#default { tweet, index }`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { TweetGrid } from './cult-ui/items/tweet-grid'
const posts = (
  [
    ['Ada', 'A tiny detail I love in a carousel? When it stops moving as soon as I start reading.'],
    ['Lin', 'Show the example. Let people try it. Then show the source.'],
    [
      'Jun',
      'Keyboard support is a feature. So are thoughtfully chosen defaults and a clear path to customizing them.',
    ],
    ['Noa', 'Today’s note — test your UI without a network connection.'],
    ['Kai', 'A little contrast goes a long way, especially on a small screen.'],
    ['Eli', 'What does your design look like with motion turned off?'],
  ] as const
).map(([name, text], i) => ({
  id: String(i),
  name,
  handle: name.toLowerCase() + '_demo',
  text,
  replies: i + 1,
  reposts: 3,
  likes: 14 + i * 3,
}))
</script>
<template>
  <TweetGrid :tweets="posts" :columns="3" spacing="md" />
</template>
```

## Component source · `tweet-grid.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export interface TweetItem {
  id: string
  name: string
  handle: string
  text: string
  avatar?: string
  date?: string
  replies?: number
  reposts?: number
  likes?: number
}
</script>
<script setup lang="ts">
import { MessageCircle, Repeat2, Heart } from '@lucide/vue'
const {
  tweets,
  columns = 3,
  spacing = 'md',
} = defineProps<{
  tweets: (string | TweetItem)[]
  columns?: 1 | 2 | 3 | 4 | 5
  spacing?: 'sm' | 'md' | 'lg'
}>()
</script>
<template>
  <div
    class="cu-posts"
    :style="{ '--columns': columns, '--gap': { sm: 8, md: 16, lg: 24 }[spacing] + 'px' }"
  >
    <article v-for="(tweet, i) in tweets" :key="typeof tweet === 'string' ? tweet : tweet.id">
      <slot :tweet="tweet" :index="i">
        <a
          v-if="typeof tweet === 'string'"
          :href="'https://x.com/i/status/' + encodeURIComponent(tweet)"
          target="_blank"
          rel="noopener noreferrer"
          >View post {{ tweet }} ↗</a
        >
        <template v-else>
          <header>
            <img v-if="tweet.avatar" :src="tweet.avatar" alt="" loading="lazy" />
            <span v-else>{{ Array.from(tweet.name)[0] }}</span>
            <div>
              <strong>{{ tweet.name }}</strong><small>@{{ tweet.handle.replace(/^@/, '') }}</small>
            </div>
          </header>
          <p>{{ tweet.text }}</p>
          <footer>
            <span><MessageCircle :size="15" aria-label="Replies" />{{ tweet.replies ?? 0 }}</span
            ><span><Repeat2 :size="15" aria-label="Reposts" />{{ tweet.reposts ?? 0 }}</span
            ><span><Heart :size="15" aria-label="Likes" />{{ tweet.likes ?? 0 }}</span
            ><time v-if="tweet.date">{{ tweet.date }}</time>
          </footer>
        </template>
      </slot>
    </article>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
