var e=`<script setup lang="ts">
import { Dock, DockCard, DockCardInner, DockDivider } from 'cult-ui-vue'
import { ref } from 'vue'
import { Mail, Compass, Layers, CalendarDays, Folder } from '@lucide/vue'
const selected = ref('')
const apps = [
  { name: 'Mail', color: '#248afb', icon: Mail, mark: 'M' },
  { name: 'Compass', color: '#05ae93', icon: Compass, mark: 'C' },
  { name: 'Layers', color: '#985aff', icon: Layers, mark: 'L' },
  { name: 'Events', color: '#ff545c', icon: CalendarDays, mark: '24' },
  { name: 'Files', color: '#efa235', icon: Folder, mark: 'F' },
]
function image(color: string, mark: string) {
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><defs><linearGradient id="b" x2=".24" y2="1"><stop stop-color="white" stop-opacity=".38"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient></defs><rect width="60" height="60" rx="15" fill="\${color}"/><rect width="60" height="60" rx="15" fill="url(#b)"/><text x="30" y="41" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="bold" fill="white">\${mark}</text></svg>\`,
    )
  )
}
<\/script>
<template>
  <Dock @change="selected = $event">
    <template v-for="(app, i) in apps" :key="app.name">
      <DockDivider v-if="i === 4" />
      <DockCard :id="String(i)" :aria-label="app.name" :title="app.name">
        <DockCardInner :id="String(i)" :src="image(app.color, app.mark)"
          ><component :is="app.icon" style="color: #292939" :size="22"
        /></DockCardInner>
      </DockCard>
    </template>
  </Dock>
</template>
`;export{e as default};