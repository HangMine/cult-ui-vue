var e=`<script lang="ts">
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
<\/script>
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
<\/script>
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
`;export{e as default};