var e=`<script setup lang="ts">
import { SidePanel } from 'cult-ui-vue'
import { ref } from 'vue'
import { ChevronRight, PanelsTopLeft, Check } from '@lucide/vue'
const open = ref(false),
  active = ref('App icons')
<\/script>
<template>
  <SidePanel v-model:panel-open="open">
    <template #renderButton="{ toggle, panelId }"
      ><button
        type="button"
        class="cu-side-toggle"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="toggle"
      >
        <PanelsTopLeft :size="17" />Workspace <ChevronRight :size="15" /></button
    ></template>
    <div style="display: grid; gap: 10px; padding-block: 10px">
      <b>Recently opened</b>
      <button
        class="cu-action cu-subtle"
        v-for="name in ['App icons', 'Mobile flows', 'Research notes']"
        :key="name"
        :aria-pressed="active === name"
        @click="active = name"
      >
        <Check v-if="active === name" :size="15" />{{ name }}
      </button>
    </div>
  </SidePanel>
</template>
`;export{e as default};