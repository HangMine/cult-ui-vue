<script setup lang="ts">
import { computed } from 'vue'
import { Check, Copy } from '@lucide/vue'
import { CopyButton } from 'cult-ui-vue/copy-button'
import { t } from './catalog'

const props = defineProps<{ value: string; label: string; context?: string }>()
const fullLabel = computed(() => (props.context ? props.label + ' · ' + props.context : props.label))
const done = computed(() => t('已复制', 'Copied'))
</script>

<template>
  <CopyButton :value="value">
    <template #trigger="{ copy, copied }">
      <button
        type="button"
        class="cu-icon-btn"
        data-variant="ghost"
        :aria-label="copied ? done : fullLabel"
        :title="copied ? done : fullLabel"
        @click="copy"
      >
        <Check v-if="copied" :size="15" /><Copy v-else :size="15" />
        <span>{{ copied ? done : label }}</span>
      </button>
    </template>
  </CopyButton>
</template>
