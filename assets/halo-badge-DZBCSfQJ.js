var e=`<script setup lang="ts">
import { HaloBadge } from 'cult-ui-vue'
import { ref } from 'vue'
import { Minus, Plus } from '@lucide/vue'
const count = ref(9)
<\/script>
<template>
  <div style="display: grid; gap: 18px; justify-items: center">
    <div style="display: flex; flex-wrap: wrap; gap: 12px; justify-content: center">
      <HaloBadge live variant="success">Live</HaloBadge>
      <HaloBadge>Preview</HaloBadge>
      <HaloBadge variant="destructive" tabular-nums role="status">{{ count }}</HaloBadge>
    </div>
    <div class="cu-inline">
      <button
        class="cu-icon-btn"
        type="button"
        aria-label="Decrease count"
        :disabled="count === 0"
        @click="count--"
      >
        <Minus :size="15" />
      </button>
      <button class="cu-action cu-subtle" type="button" @click="count = 9">Reset</button>
      <button class="cu-icon-btn" type="button" aria-label="Increase count" @click="count++">
        <Plus :size="15" />
      </button>
    </div>
  </div>
</template>
`;export{e as default};