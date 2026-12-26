var e=`<script setup lang="ts">
import { CommentBubble, Code, Cursor } from 'cult-ui-vue'
<\/script>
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
`;export{e as default};