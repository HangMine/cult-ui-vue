var e=`<script setup lang="ts">
import { AppleProDisplayXDR } from 'cult-ui-vue'
import { ref } from 'vue'
const modes = ['grading', 'wallpaper', 'photo', 'gradient'] as const
const mode = ref<(typeof modes)[number]>('wallpaper'),
  app = ref('')
<\/script>
<template>
  <div style="width: min(100%, 760px); display: grid; justify-items: center; gap: 18px">
    <AppleProDisplayXDR :initial-mode="mode" @mode-change="mode = $event" @app="app = $event" />
    <div class="cu-inline">
      <select aria-label="Screen content" class="cu-action cu-subtle" v-model="mode">
        <option v-for="name in modes" :key="name">{{ name }}</option></select
      ><small v-if="app && ['wallpaper', 'gradient'].includes(mode)">Selected · {{ app }}</small>
    </div>
  </div>
</template>
`;export{e as default};