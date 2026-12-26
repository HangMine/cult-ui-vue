var e=`<script setup lang="ts">
import { computed, ref, useId, watch, nextTick, useTemplateRef } from 'vue'
import { TabsRoot, TabsList, TabsTrigger, TabsIndicator, TabsContent } from 'reka-ui'
import CopyButton from './copy-button.vue'
import { FileIcons } from './file-icons'
import { highlightCode } from '../shared/highlight'
export interface CodeTab {
  label: string
  code: string
  language?: string
}
const p = withDefaults(defineProps<{ tabs?: CodeTab[]; code?: string; language?: string }>(), {
  language: 'bash',
  code: '',
})
const active = ref('0')
const tabs = computed(() =>
  p.tabs?.length ? p.tabs : [{ label: p.language, code: p.code, language: p.language }],
)
const currentCode = computed(
  () => tabs.value[Number(active.value)]?.code ?? tabs.value[0]?.code ?? p.code,
)
const pre = useTemplateRef<HTMLElement[]>('pre')
watch(tabs, (list) => {
  if (!list[Number(active.value)]) active.value = '0'
})
watch(active, async () => {
  await nextTick()
  pre.value?.forEach((el) => el.scrollTo?.(0, 0))
})
<\/script>
<template>
  <TabsRoot class="cu-code" v-model="active">
    <header>
      <TabsList aria-label="Files" class="cu-code-list">
        <TabsTrigger v-for="(file, i) of tabs" :key="i" class="cu-code-tab" :value="String(i)"
          ><FileIcons :language="file.language || file.label" width="15" height="15" />{{
            file.label
          }}</TabsTrigger
        >
        <TabsIndicator class="cu-code-line" /> </TabsList
      ><CopyButton :value="currentCode" tooltip="Copy code" />
    </header>
    <TabsContent v-for="(file, i) of tabs" :key="i" :value="String(i)" class="cu-code-pane">
      <pre ref="pre"><code v-html="highlightCode(file.code,file.language??language)"/></pre>
    </TabsContent>
  </TabsRoot>
</template>
`;export{e as default};