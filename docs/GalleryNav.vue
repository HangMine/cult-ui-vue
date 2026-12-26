<script setup lang="ts">
import { nextTick, ref, useId, useTemplateRef, watch } from 'vue'
import { useResizeObserver } from '@vueuse/core'
import { Bookmark, BookOpenText, ChevronRight, LayoutGrid } from '@lucide/vue'
import { favorites, groupName, items, t } from './catalog'
import { groupEntries } from './groups'
import { pageLink } from './navigation'

const props = defineProps<{ selectedGroup: string; selectedId?: string; saved: boolean }>()
defineEmits<{ select: []; docs: [] }>()
const nav = useTemplateRef<HTMLElement>('nav')
// Vue also uses numeric suffixes for IDs in async components.
const id = 'gallery-group-' + useId()
const groups = groupEntries(items)
const expanded = ref(new Set<string>())
function toggle(name: string) {
  if (expanded.value.has(name)) expanded.value.delete(name)
  else expanded.value.add(name)
}

// Only scroll the menu. On short screens the whole nav scrolls instead of
// the category list. scrollIntoView would also move the page.
function revealCurrent() {
  const panel = [
    nav.value?.querySelector<HTMLElement>('.lab-nav-list'),
    nav.value,
    nav.value?.closest<HTMLElement>('.lab-aside, .lab-drawer'),
  ].find((el) => el && el.scrollHeight > el.clientHeight)
  const link = nav.value?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!panel?.clientHeight || !link) return
  if (!props.selectedGroup) {
    panel.scrollTop = 0
    return
  }
  const rect = link.getBoundingClientRect()
  const box = panel.getBoundingClientRect()
  if (rect.top < box.top + 8 || rect.bottom > box.bottom - 8)
    panel.scrollTop += rect.top - box.top - panel.clientHeight / 2
}
useResizeObserver(nav, revealCurrent)
watch(
  () => [props.selectedGroup, props.selectedId, props.saved],
  () => {
    if (props.selectedGroup) expanded.value.add(props.selectedGroup)
    nextTick(revealCurrent)
  },
  { immediate: true },
)
</script>
<template>
  <nav ref="nav" class="lab-nav" :aria-label="t('组件分类', 'Component groups')">
    <a
      v-bind="pageLink()"
      @click="$emit('select')"
      :aria-current="!selectedGroup && !saved ? 'page' : undefined"
      ><LayoutGrid />{{ t('全部组件', 'All components') }}<small>{{ items.length }}</small></a
    >
    <a href="#/saved" @click="$emit('select')" :aria-current="saved ? 'page' : undefined"
      ><Bookmark />{{ t('我的收藏', 'Saved') }}<small>{{ favorites.length }}</small></a
    >
    <button type="button" class="lab-docs-link" aria-haspopup="dialog" @click="$emit('docs')">
      <BookOpenText />{{ t('AI 文档', 'AI docs') }}
    </button>
    <h2>{{ t('按分类浏览', 'Categories') }}</h2>
    <div class="lab-nav-list">
      <div v-for="(group, index) in groups" :key="group.name">
        <div class="lab-group" :data-expanded="expanded.has(group.name)">
          <button
            type="button"
            :aria-label="
              (expanded.has(group.name) ? t('收起', 'Collapse ') : t('展开', 'Expand ')) +
              groupName(group.name)
            "
            :aria-expanded="expanded.has(group.name)"
            :aria-controls="id + '-' + index"
            @click="toggle(group.name)"
          >
            <ChevronRight />
          </button>
          <a
            :href="'#/group/' + encodeURIComponent(group.name)"
            :aria-current="group.name === selectedGroup && !selectedId ? 'page' : undefined"
            @click="$emit('select')"
            >{{ groupName(group.name) }}<small>{{ group.entries.length }}</small></a
          >
        </div>
        <div :id="id + '-' + index" class="lab-subnav" :hidden="!expanded.has(group.name)">
          <template v-if="expanded.has(group.name)">
            <template v-for="(item, i) in group.entries" :key="item.id">
              <h3 v-if="item.subgroup && item.subgroup !== group.entries[i - 1]?.subgroup">
                {{ t(item.subgroup === 'Inputs' ? '输入与附件' : '生成式界面', item.subgroup) }}
              </h3>
              <a
                v-bind="pageLink(item.id)"
                :aria-current="selectedId === item.id ? 'page' : undefined"
                @click="$emit('select')"
                >{{ item.title }}</a
              >
            </template>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>
