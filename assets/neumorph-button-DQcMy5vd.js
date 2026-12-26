var e=`<script setup lang="ts">
withDefaults(
  defineProps<{
    intent?: 'default' | 'primary' | 'secondary' | 'danger'
    size?: 'small' | 'medium' | 'large'
    loading?: boolean
    disabled?: boolean
    fullWidth?: boolean
    type?: 'button' | 'submit' | 'reset'
  }>(),
  { intent: 'default', size: 'medium', type: 'button' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
<\/script>
<template>
  <button
    @click="emit('click', $event)"
    class="cu-press cu-neumorph"
    :type="type"
    :data-size="size"
    :data-intent="intent"
    :style="{ width: fullWidth ? '100%' : undefined }"
    :disabled="disabled || loading"
    :aria-busy="loading"
  >
    <span v-if="loading" class="cu-spinner" aria-hidden="true" /><slot v-if="loading" name="loading"
      >Loading</slot
    ><slot v-else />
  </button>
</template>
`;export{e as default};