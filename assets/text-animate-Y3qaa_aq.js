var e=`<script setup lang="ts">
import { TextAnimate } from 'cult-ui-vue'
import { ref } from 'vue'
const effects = [
  'fadeIn',
  'fadeInUp',
  'popIn',
  'shiftInUp',
  'rollIn',
  'whipIn',
  'whipInUp',
  'calmInUp',
] as const
const mode = ref<(typeof effects)[number]>('whipInUp'),
  replay = ref(0)
<\/script>
<template>
  <div style="display: grid; gap: 24px; justify-items: center; text-align: center">
    <TextAnimate text="Hello, Vue." :type="mode" :key="replay" />
    <div class="cu-inline">
      <select aria-label="Animation" class="cu-action cu-subtle" v-model="mode">
        <option v-for="effect in effects" :key="effect">{{ effect }}</option></select
      ><button class="cu-action" @click="replay++">Replay</button>
    </div>
  </div>
</template>
`;export{e as default};