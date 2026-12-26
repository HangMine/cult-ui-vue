var e=`<script setup lang="ts">
import { ToolbarExpandable } from 'cult-ui-vue'
import { ref } from 'vue'
import { Palette, Eye, Type } from '@lucide/vue'
const tools = [
  { id: 'color', title: 'Color', icon: Palette, description: 'Select a text color' },
  { id: 'size', title: 'Type', icon: Type, description: 'Adjust the label size' },
  { id: 'preview', title: 'Preview', icon: Eye, description: 'Try your settings' },
]
const color = ref('#8967ea'),
  size = ref(23)
<\/script>
<template>
  <ToolbarExpandable :steps="tools" badge-text="Editor">
    <template #color
      ><div class="cu-inline">
        <input type="color" aria-label="Color" v-model="color" /><code>{{ color }}</code>
      </div></template
    >
    <template #size
      ><div class="cu-inline">
        <input type="range" min="10" max="36" v-model="size" aria-label="Text size" />{{ size }}px
      </div></template
    >
    <template #preview><b :style="{ color, fontSize: size + 'px' }">A new idea.</b></template>
  </ToolbarExpandable>
</template>
`;export{e as default};