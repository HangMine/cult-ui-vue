<script setup lang="ts">
import { computed } from 'vue'
import { Bookmark, LayoutGrid } from '@lucide/vue'
import { favorites, groupList, groupName, items, t } from './catalog'
import { pageLink } from './navigation'

defineProps<{ selectedGroup: string; saved: boolean }>()
defineEmits<{ select: [] }>()
const groups = computed(() =>
  groupList.map((name) => ({
    name,
    label: groupName(name),
    count: items.filter((t) => t.group === name).length,
  })),
)
const categoryHref = (group: string) => '#/group/' + encodeURIComponent(group)
</script>
<template>
  <nav class="lab-nav" :aria-label="t('组件分类', 'Component groups')">
    <a
      v-bind="pageLink()"
      @click="$emit('select')"
      :aria-current="!selectedGroup && !saved ? 'page' : undefined"
      ><LayoutGrid />{{ t('全部组件', 'All components') }}<small>{{ items.length }}</small></a
    >
    <a href="#/saved" @click="$emit('select')" :aria-current="saved ? 'page' : undefined"
      ><Bookmark />{{ t('我的收藏', 'Saved') }}<small>{{ favorites.length }}</small></a
    >
    <h2>{{ t('按分类浏览', 'Categories') }}</h2>
    <a
      v-for="g in groups"
      :key="g.name"
      :href="categoryHref(g.name)"
      @click="$emit('select')"
      :aria-current="g.name === selectedGroup ? 'page' : undefined"
      ><i />{{ g.label }}<small>{{ g.count }}</small></a
    >
  </nav>
</template>
