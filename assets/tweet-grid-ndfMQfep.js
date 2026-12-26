var e=`<script setup lang="ts">
import { TweetGrid } from 'cult-ui-vue'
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
<\/script>
<template>
  <TweetGrid :tweets="posts" :columns="3" spacing="md" />
</template>
`;export{e as default};