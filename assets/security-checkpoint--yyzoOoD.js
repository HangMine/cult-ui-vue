var e=`<script lang="ts">
export {
  SecurityCheckpointBlueLines,
  SecurityCheckpointRedLines,
  SecurityCheckpointCard,
  CHECKPOINT_LINES,
} from '../shared/checkpoint'
<\/script>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  SecurityCheckpointBlueLines,
  SecurityCheckpointRedLines,
  SecurityCheckpointCard,
  CHECKPOINT_LINES,
  type CheckpointLine,
} from '../shared/checkpoint'
const {
  title = 'Studio',
  subtitle = 'Security Checkpoint',
  message = 'Preview of a browser check. This demo runs locally.',
  lines = CHECKPOINT_LINES,
} = defineProps<{
  title?: string
  subtitle?: string
  message?: string
  lines?: CheckpointLine[]
}>()
const mounted = ref(false)
onMounted(() => (mounted.value = true))
<\/script>
<template>
  <div class="cu-checkpoint" data-slot="security-checkpoint">
    <SecurityCheckpointBlueLines :lines="lines" :mounted="mounted" />
    <SecurityCheckpointRedLines :lines="lines" :mounted="mounted" />
    <SecurityCheckpointCard :title="title" :subtitle="subtitle" :message="message" :mounted="mounted"
      ><slot>{{ message }}</slot></SecurityCheckpointCard
    >
  </div>
</template>
`;export{e as default};