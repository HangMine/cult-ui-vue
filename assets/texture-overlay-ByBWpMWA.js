var e=`<script setup lang="ts">
import { textureStyles, type TextureType } from '../shared/texture'
withDefaults(defineProps<{ texture: TextureType; opacity?: number; className?: string }>(), {
  opacity: 1,
})
<\/script>
<template>
  <div
    v-if="texture !== 'none'"
    aria-hidden="true"
    class="cu-overlay"
    :class="className"
    :style="{ ...textureStyles[texture], opacity }"
  />
</template>
`;export{e as default};