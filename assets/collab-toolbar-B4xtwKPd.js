var e=`<script lang="ts">
export { icons, CollabToolbarIcon, CollabToolbarDivider } from '../shared/collab'
<\/script>
<script setup lang="ts">
import {
  CollabToolbarIcon,
  CollabToolbarDivider,
  type Collaborator,
  type IconKey,
  type ToolbarGroup,
} from '../shared/collab'
import CollabAvatar from './collab-avatar.vue'
defineProps<{ groups: ToolbarGroup[]; avatars?: Collaborator[]; modelValue?: IconKey }>()
const emit = defineEmits<{ 'update:modelValue': [key: IconKey]; select: [key: IconKey] }>()
function select(key: IconKey) {
  emit('update:modelValue', key)
  emit('select', key)
}
<\/script>
<template>
  <div class="cu-collab-toolbar" data-slot="collab-toolbar" role="group" aria-label="Collaboration">
    <template v-for="(group, i) in groups" :key="i">
      <CollabToolbarDivider v-if="i" />
      <div v-if="Array.isArray(group)" class="cu-tool-icons">
        <CollabToolbarIcon
          v-for="icon in group"
          :key="icon"
          :icon="icon"
          :aria-pressed="modelValue === icon"
          @click="select(icon)"
        />
      </div>
      <div v-else class="cu-tool-avatars">
        <template v-for="person in avatars" :key="person.name">
          <slot name="avatar" :person="person">
            <img
              v-if="person.imageUrl"
              width="24"
              height="24"
              :alt="person.name"
              :src="person.imageUrl"
              :title="person.name"
            />
            <CollabAvatar v-else :name="person.name" :color="person.color" />
          </slot>
        </template>
      </div>
    </template>
    <slot />
  </div>
</template>
`;export{e as default};