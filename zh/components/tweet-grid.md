# Tweet Grid · Cult UI Vue

把本地动态排成三列瀑布流，无需加载第三方嵌入脚本。

只需要组件时安装 tweet-grid.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（tweet-grid-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/tweet-grid/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/tweet-grid.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/tweet-grid-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/tweet-grid`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/tweet-grid-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `TweetGrid`
- `tweets: (string | TweetItem)[]`（必填）
- `columns?: 1 | 2 | 3 | 4 | 5`
- `spacing?: "md" | "sm" | "lg"`
- `#default { tweet, index }`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `tweet-grid.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
