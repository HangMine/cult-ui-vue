var e=`<script setup lang="ts">
import {
  DitherImage,
  DitherImageFrame,
  DitherImageReveal,
  DitherImageContent,
  DitherImageOverlay,
  DitherImageCaption,
} from 'cult-ui-vue'
import { ref, useTemplateRef, onBeforeUnmount } from 'vue'
import { twilightPoster } from '../src/demo/demo-media'
const image = ref(twilightPoster),
  cut = ref(43),
  input = useTemplateRef('input')
const options = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const
const size = ref<(typeof options)[number]>('xl')
let local = ''
function release() {
  if (local) URL.revokeObjectURL(local)
}
function upload(e: Event) {
  const el = e.target as HTMLInputElement,
    file = el.files?.[0]
  if (!file || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return
  release()
  local = URL.createObjectURL(file)
  image.value = local
  el.value = ''
}
onBeforeUnmount(release)
<\/script>
<template>
  <div style="width: min(100%, 460px); display: grid; gap: 14px">
    <DitherImage>
      <DitherImageReveal style="border-radius: 14px">
        <DitherImageFrame :size="size" aspect-ratio="video" :brightness="0.75">
          <DitherImageContent fill :src="image" alt="Dithered preview" />
        </DitherImageFrame>
        <DitherImageOverlay
          fill
          :src="image"
          :to="Math.min(100, cut + 8)"
          :from="Math.max(0, cut - 8)"
          alt=""
        />
      </DitherImageReveal>
      <DitherImageCaption>Original and dithered · {{ size }}</DitherImageCaption>
    </DitherImage>
    <input
      type="range"
      min="0"
      max="100"
      v-model.number="cut"
      aria-label="Reveal original"
      style="width: 100%; accent-color: currentColor"
    />
    <div class="cu-inline" style="justify-content: space-between">
      <select v-model="size" class="cu-action cu-subtle" aria-label="Dither size">
        <option v-for="n in options" :key="n">{{ n }}</option>
      </select>
      <button type="button" class="cu-action" @click="input?.click()">Choose local image</button>
      <input ref="input" type="file" accept="image/png,image/jpeg,image/webp" hidden @change="upload" />
    </div>
  </div>
</template>
`;export{e as default};