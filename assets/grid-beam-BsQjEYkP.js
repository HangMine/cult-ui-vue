var e=`<script setup lang="ts">
import { GridBeam } from 'cult-ui-vue'
import { ref } from 'vue'
const palettes = ['colorful', 'mono', 'ocean', 'sunset'] as const
const palette = ref<(typeof palettes)[number]>('colorful'),
  active = ref(true)
<\/script>
<template>
  <div style="width: min(100%, 660px); display: grid; gap: 14px; justify-items: center">
    <GridBeam
      :border-radius="18"
      :strength="1.6"
      :active="active"
      :color-variant="palette"
      :rows="4"
      :cols="5"
      divider-stroke="#292d34"
      style="width: 100%; background: #0b0c10; color: white"
    >
      <div style="height: 290px; display: grid; place-items: center">
        <button
          class="cu-action"
          style="
            background: #111118;
            border: 1px solid #ffffff47;
            color: white;
            box-shadow: 0 0 27px #0009;
          "
          @click="active = !active"
        >
          {{ active ? 'Turn off' : 'Turn on' }}
        </button>
      </div>
    </GridBeam>
    <select class="cu-action cu-subtle" v-model="palette" aria-label="Palette">
      <option v-for="name in palettes" :key="name">{{ name }}</option>
    </select>
  </div>
</template>
`;export{e as default};