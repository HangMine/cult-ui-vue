var e=`<script setup lang="ts">
import { ref, watch, onMounted, useTemplateRef, computed } from 'vue'
import { type Size, type Weight } from '../shared/headings'
const p = withDefaults(
  defineProps<{
    gifUrl: string
    text: string
    size?: Size
    weight?: Weight
    font?: 'default' | 'mono' | 'serif'
    className?: string
    fallbackColor?: string
    transitionDuration?: number
  }>(),
  {
    fallbackColor: 'currentColor',
    transitionDuration: 300,
    size: 'default',
    weight: 'bold',
    font: 'default',
  },
)
const loaded = ref(false),
  image = useTemplateRef('image')
const emit = defineEmits<{ load: []; error: [] }>()
watch(
  () => p.gifUrl,
  () => (loaded.value = false),
)
const style = computed(() => ({
  backgroundImage: loaded.value ? 'url(' + JSON.stringify(p.gifUrl) + ')' : 'none',
  color: loaded.value ? 'transparent' : p.fallbackColor,
  transitionDuration: p.transitionDuration + 'ms',
}))
function show() {
  if (!loaded.value) {
    loaded.value = true
    emit('load')
  }
}
onMounted(() => {
  if (image.value?.complete && image.value.naturalWidth) show()
})
function fail() {
  loaded.value = false
  emit('error')
}
<\/script>
<template>
  <span class="cu-gif-wrap"
    ><img
      v-if="gifUrl"
      ref="image"
      :key="gifUrl"
      :src="gifUrl"
      width="1"
      height="1"
      alt=""
      aria-hidden="true"
      @load="show"
      @error="fail"
    /><span
      :class="['cu-text-gif', 'cu-text-' + size, 'cu-weight-' + weight, 'cu-type-' + font, className]"
      :style="style"
      >{{ text }}</span
    ></span
  >
</template>
`;export{e as default};