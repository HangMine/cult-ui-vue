var e=`<script setup lang="ts">
import { ref, watch } from 'vue'
import { TabsRoot, TabsList, TabsTrigger, TabsContent, TabsIndicator } from 'reka-ui'
import { useControllable } from '../shared/model'
type Id = number | string
const p = defineProps<{
  tabs: { id: Id; label: string; content?: string; disabled?: boolean }[]
  rounded?: string
  roundedInner?: string
  modelValue?: Id
  defaultValue?: Id
}>()
const emit = defineEmits<{ 'update:modelValue': [id: Id]; change: [id: Id] }>()
const current = useControllable(
  () => p.modelValue,
  p.defaultValue ?? p.tabs[0]?.id ?? '',
  (v) => {
    emit('update:modelValue', v)
    emit('change', v)
  },
)
const direction = ref(1)
const index = (id: Id) => p.tabs.findIndex((t) => t.id === id)
watch(current, (v, old) => {
  direction.value = index(v) >= index(old) ? 1 : -1
})
watch(
  () => p.tabs.map((t) => t.id),
  (ids) => {
    if (!ids.includes(current.value) && ids.length) current.value = ids[0]!
  },
)
<\/script>
<template>
  <TabsRoot
    v-model="current"
    class="cu-dir-tabs"
    :class="rounded"
    :style="{ '--cu-direction': direction }"
  >
    <TabsList class="cu-tab-list" data-variant="pill" aria-label="Sections">
      <TabsIndicator class="cu-tab-indicator" />
      <TabsTrigger
        v-for="t of tabs"
        :key="t.id"
        :value="t.id"
        class="cu-tab-trigger"
        :disabled="t.disabled"
        >{{ t.label }}</TabsTrigger
      >
    </TabsList>
    <div class="cu-dir-clip">
      <TabsContent
        v-for="t of tabs"
        :key="t.id"
        :value="t.id"
        class="cu-dir-content"
        :class="roundedInner"
        ><slot :name="String(t.id)" :tab="t"
          ><slot :tab="t">{{ t.content }}</slot></slot
        ></TabsContent
      >
    </div></TabsRoot
  >
</template>
`;export{e as default};