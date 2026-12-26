<script setup lang="ts">
import { Button } from '@/registry/default/ui/button'
import { Check, Copy } from '@lucide/vue'
import { CopyButton } from '../items/copy-button'

defineProps<{ value: string; tooltip?: string; disabled?: boolean }>()
</script>

<template>
  <CopyButton :value="value" :tooltip="tooltip">
    <template #trigger="{ copy, copied, label }">
      <Button
        type="button"
        variant="outline"
        :disabled="disabled || !value"
        :aria-label="label"
        @click="copy"
      >
        <Check v-if="copied" aria-hidden="true" />
        <Copy v-else aria-hidden="true" />
        {{ label }}
      </Button>
    </template>
  </CopyButton>
</template>
