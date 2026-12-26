var e=`<script lang="ts">
export * from '../shared/island'
<\/script>
<script setup lang="ts">
import { computed, inject } from 'vue'
import { BlobContext, DynamicIslandSizePresets, type SizePresets } from '../shared/island'
const props = defineProps<{ id?: string; size?: SizePresets }>()
const context = inject(BlobContext, null)
const current = computed(() => props.size ?? context?.state.size ?? 'default')
const style = computed(() => {
  const s = DynamicIslandSizePresets[current.value] ?? DynamicIslandSizePresets.default
  const width = Math.min(s.width, 691)
  return {
    '--island-w': width + 'px',
    '--island-h': s.aspectRatio * width + 'px',
    borderRadius: s.borderRadius + 'px',
  }
})
<\/script>
<template>
  <div
    :id="id"
    class="cu-island"
    :style="style"
    :data-size="current"
    :aria-hidden="current === 'empty' || undefined"
    :inert="current === 'empty'"
  >
    <Transition name="cu-island-swap">
      <div :key="current" class="cu-island-pane">
        <slot
          :size="current"
          :set-size="context?.setSize"
          :previous-size="context?.state.previousSize"
        />
      </div>
    </Transition>
  </div>
</template>
`;export{e as default};