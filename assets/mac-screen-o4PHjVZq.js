var e=`<script setup lang="ts">
import frame from '../assets/retro-terminal.webp'
withDefaults(defineProps<{ gifUrl?: string; alt?: string; frameSrc?: string }>(), {
  alt: 'Screen content',
})
<\/script>
<template>
  <div class="cu-retro-mac" :data-frame="frameSrc ? 'custom' : 'terminal'">
    <img :src="frameSrc || frame" alt="Retro desktop display" decoding="async" />
    <div class="cu-retro-monitor">
      <slot><img v-if="gifUrl" :src="gifUrl" :alt="alt" /><em v-else>hello.</em></slot>
    </div>
  </div>
</template>
`;export{e as default};