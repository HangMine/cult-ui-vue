<script setup lang="ts">
import { Button } from '@/registry/default/ui/button'
import { BorderBeamButton } from '../items/border-beam-button'

defineOptions({ inheritAttrs: false })
withDefaults(defineProps<{ active?: boolean; disabled?: boolean }>(), { active: true })
</script>

<template>
  <BorderBeamButton as-child variant="unstyled" border-radius="var(--radius, 12px)" :active="active">
    <Button type="button" class="rounded-[inherit]" :disabled="disabled" v-bind="$attrs">
      <slot>Continue</slot>
    </Button>
  </BorderBeamButton>
</template>
