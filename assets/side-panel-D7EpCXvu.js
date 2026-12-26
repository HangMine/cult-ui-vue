var e=`<script lang="ts">
import { part } from '../shared/primitive'
export const ResizablePanel = part('ResizablePanel', 'div', 'cu-side-frame')
<\/script>
<script setup lang="ts">
import { PanelLeft } from '@lucide/vue'
import { useId, useTemplateRef, watch } from 'vue'
import { useControllable } from '../shared/model'
const p = withDefaults(
  defineProps<{
    panelOpen?: boolean
    defaultOpen?: boolean
    handlePanelOpen?: () => void
    videoUrl?: string
  }>(),
  { panelOpen: undefined, defaultOpen: false },
)
const emit = defineEmits<{ 'update:panelOpen': [v: boolean]; openChange: [v: boolean] }>()
const open = useControllable(
  () => p.panelOpen,
  p.defaultOpen,
  (v) => {
    p.handlePanelOpen?.()
    emit('update:panelOpen', v)
    emit('openChange', v)
  },
)
const id = useId()
const panel = useTemplateRef('panel')
const drawer = useTemplateRef('drawer')
let trigger: HTMLElement | undefined
function toggle(event?: Event) {
  if (!open.value && event?.currentTarget instanceof HTMLElement) trigger = event.currentTarget
  open.value = !open.value
}
function dismiss(event: KeyboardEvent) {
  if (!open.value || event.defaultPrevented) return
  event.stopPropagation()
  open.value = false
}
// Move focus before the closed drawer becomes inert, including controlled closes.
watch(open, (visible) => {
  if (visible || !drawer.value?.contains(document.activeElement)) return
  const button = trigger?.isConnected
    ? trigger
    : panel.value?.querySelector<HTMLElement>('[aria-expanded]')
  button?.focus()
})
<\/script>
<template>
  <ResizablePanel>
    <section ref="panel" class="cu-side-panel" :data-open="open" @keydown.esc="dismiss">
      <slot name="renderButton" :toggle="toggle" :open="open" :panelId="id"
        ><button
          type="button"
          class="cu-side-toggle"
          @click="toggle"
          :aria-expanded="open"
          :aria-controls="id"
        >
          <PanelLeft :size="18" />{{ open ? 'Close' : 'Explore' }}
        </button></slot
      >
      <div ref="drawer" class="cu-side-drawer" :id="id" :inert="!open">
        <div>
          <div class="cu-side-content">
            <video v-if="videoUrl" :src="videoUrl" playsinline controls preload="none" /><slot
              :toggle="toggle"
              :open="open"
            />
          </div>
        </div>
      </div>
    </section>
  </ResizablePanel>
</template>
`;export{e as default};