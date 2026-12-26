var e=`<script setup lang="ts">
import { FamilyButton } from 'cult-ui-vue'
import { ref } from 'vue'
import { Bookmark, Heart, Star } from '@lucide/vue'
const actions = { Bookmark, Favorite: Heart, Star }
const selected = ref(''),
  open = ref(false)
function select(item: string, close: () => void) {
  selected.value = item
  close()
}
<\/script>
<template>
  <FamilyButton v-slot="{ close }" @expanded-change="open = $event">
    <div style="display: grid; gap: 5px; padding: 10px">
      <button
        v-for="(icon, item) in actions"
        type="button"
        :key="item"
        class="cu-action cu-subtle"
        @click="select(item, close)"
      >
        <component :is="icon" :size="15" />{{ item }}
      </button>
    </div>
  </FamilyButton>
  <div v-if="selected && !open" role="status" style="font-size: 13px; margin-left: 12px">
    {{ selected }}
  </div>
</template>
`;export{e as default};