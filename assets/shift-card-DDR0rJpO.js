var e=`<script lang="ts">
import { part } from '../shared/primitive'
import { defineComponent, h } from 'vue'
export const ShiftCardHeader = part('ShiftCardHeader', 'header', 'cu-shift-header')
export const ShiftCardContent = defineComponent({
  name: 'ShiftCardContent',
  props: { isHovered: Boolean },
  setup(p, { slots }) {
    return () => h('div', { class: 'cu-shift-content', 'data-hovered': p.isHovered }, slots.default?.())
  },
})
<\/script>
<script setup lang="ts">
import { ref } from 'vue'
defineProps<{
  topContent?: string
  middleContent?: string
  topAnimateContent?: string
  bottomContent?: string
}>()
const pointer = ref(false),
  focus = ref(false),
  locked = ref(false)
<\/script>
<template>
  <section
    class="cu-shift cu-surface"
    :data-active="pointer || focus || locked"
    tabindex="0"
    @pointerenter="pointer = $event.pointerType !== 'touch'"
    @pointerleave="pointer = false"
    @focusin="focus = true"
    @focusout="focus = false"
    @keydown.esc="locked = focus = pointer = false"
    @click.self="locked = !locked"
  >
    <div class="cu-shift-header">
      <slot name="topContent">{{ topContent }}</slot>
    </div>
    <div class="cu-shift-space">
      <div class="cu-shift-front" :inert="pointer || focus || locked">
        <slot name="middleContent"
          ><slot>{{ middleContent }}</slot></slot
        >
      </div>
      <div class="cu-shift-back" :inert="!(pointer || focus || locked)">
        <slot name="topAnimateContent">{{ topAnimateContent }}</slot>
      </div>
    </div>
    <footer>
      <slot name="bottomContent">{{ bottomContent }}</slot>
    </footer>
  </section>
</template>
`;export{e as default};