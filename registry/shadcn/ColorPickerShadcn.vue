<script setup lang="ts">
import { Button } from '@/registry/default/ui/button'
import { ColorPicker } from '../items/color-picker'

const color = defineModel<string>({ default: '#007AFF' })
defineProps<{ label?: string; disabled?: boolean; presets?: string[] }>()
</script>

<template>
  <ColorPicker v-model="color" :label="label" :disabled="disabled" :presets="presets" format="hex">
    <template #trigger="{ color: swatch, hex }">
      <Button type="button" variant="outline" :disabled="disabled">
        <span
          aria-hidden="true"
          class="size-4 rounded-sm border"
          :style="{ backgroundColor: swatch }"
        />
        <span class="font-mono">{{ hex }}</span>
      </Button>
    </template>
  </ColorPicker>
</template>
