var e=`<script setup lang="ts">
import {
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  RotateCw,
  MoreHorizontal,
  PanelLeft,
} from '@lucide/vue'
import { type Component } from 'vue'
interface SidebarItem {
  icon?: Component
  label: string
  active?: boolean
  badge?: string | number
}
withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg' | 'xl'
    showSidebar?: boolean
    sidebarPosition?: 'left' | 'right' | 'top' | 'bottom'
    headerStyle?: 'minimal' | 'full'
    variant?: 'chrome' | 'safari' | 'generic'
    theme?: 'light' | 'dark' | 'auto'
    url?: string
    sidebarItems?: SidebarItem[]
    className?: string
  }>(),
  {
    size: 'md',
    showSidebar: false,
    sidebarPosition: 'left',
    headerStyle: 'minimal',
    variant: 'generic',
    theme: 'auto',
    sidebarItems: () => [
      { label: 'Dashboard', active: true },
      { label: 'Analytics', badge: 3 },
      { label: 'Settings' },
      { label: 'Profile' },
    ],
  },
)
const emit = defineEmits<{ select: [item: SidebarItem, index: number] }>()
const widths = { sm: 510, md: 720, lg: 960, xl: 1280 }
<\/script>
<template>
  <div
    class="cu-browser"
    :class="className"
    :data-theme="theme"
    :data-browser="variant"
    :style="{ maxWidth: widths[size] + 'px' }"
  >
    <header class="cu-browser-bar">
      <span class="cu-browser-buttons" :data-minimal="headerStyle === 'minimal'" aria-hidden="true"
        ><i /><i /><i
      /></span>
      <div v-if="headerStyle === 'full'" class="cu-browser-icons">
        <PanelLeft v-if="variant === 'safari'" :size="14" /><ChevronLeft :size="14" /><ChevronRight
          :size="14"
        /><RotateCw v-if="variant === 'chrome'" :size="13" />
      </div>
      <div v-if="url || headerStyle === 'full'" class="cu-address">
        <LockKeyhole v-if="!url?.startsWith('http:')" :size="11" /><span>{{
          url || 'https://example.com'
        }}</span>
      </div>
      <MoreHorizontal v-if="headerStyle === 'full'" :size="16" style="flex: none" />
      <slot name="actions" />
    </header>
    <div class="cu-browser-main" :data-position="sidebarPosition">
      <div v-if="showSidebar" class="cu-browser-side">
        <slot name="sidebar">
          <button
            v-for="(item, i) in sidebarItems"
            :key="item.label"
            type="button"
            :aria-pressed="item.active ?? false"
            @click="emit('select', item, i)"
          >
            <component v-if="item.icon" :is="item.icon" :size="14" />{{ item.label
            }}<b v-if="item.badge != null">{{ item.badge }}</b>
          </button>
        </slot>
      </div>
      <div class="cu-browser-content"><slot /></div>
    </div>
  </div>
</template>
`;export{e as default};