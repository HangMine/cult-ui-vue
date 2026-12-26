<script setup lang="ts">
import { onMounted, onBeforeUnmount, useTemplateRef, useId } from 'vue'
import { X } from '@lucide/vue'
import { t } from './catalog'
defineProps<{ title: string; drawer?: boolean }>()
const emit = defineEmits<{ close: [] }>()
const el = useTemplateRef('modal')
const id = useId()
onMounted(() => el.value?.showModal())
onBeforeUnmount(() => el.value?.close())
</script>
<template>
  <dialog
    class="lab-dialog"
    :class="{ 'lab-drawer': drawer }"
    :aria-labelledby="id"
    ref="modal"
    @click.self="el?.close()"
    @close="emit('close')"
  >
    <div class="lab-sheet-body">
      <header>
        <div class="lab-sheet-heading">
          <slot name="icon" />
          <div>
            <h2 :id="id">{{ title }}</h2>
            <slot name="subtitle" />
          </div>
        </div>
        <button type="button" class="lab-icon" :aria-label="t('关闭', 'Close')" @click="el?.close()">
          <X />
        </button>
      </header>
      <slot />
    </div>
  </dialog>
</template>
