var e=`<script lang="ts">
export { configAtom } from '../shared/lens'
<\/script>
<script setup lang="ts">
import LensSurface from '../shared/LensSurface.vue'
import { configAtom, type ShaderConfig } from '../shared/lens'
withDefaults(
  defineProps<{ config?: Partial<ShaderConfig>; className?: string; darkMode?: boolean }>(),
  { darkMode: undefined },
)
<\/script>
<template>
  <LensSurface
    :config="{ ...configAtom, ...config }"
    :class="className"
    :dark-mode="darkMode"
    mode="theme"
  />
</template>
`;export{e as default};