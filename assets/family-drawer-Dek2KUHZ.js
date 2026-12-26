var e=`<script setup lang="ts">
import {
  FamilyDrawerRoot,
  FamilyDrawerTrigger,
  FamilyDrawerPortal,
  FamilyDrawerContent,
  FamilyDrawerOverlay,
  FamilyDrawerAnimatedWrapper,
  FamilyDrawerAnimatedContent,
  FamilyDrawerClose,
  FamilyDrawerHeader,
  FamilyDrawerButton,
  FamilyDrawerSecondaryButton,
} from 'cult-ui-vue'
import { ref } from 'vue'
import { Wallet, History, Check } from '@lucide/vue'
const open = ref(false),
  view = ref('default')
<\/script>
<template>
  <FamilyDrawerRoot v-model:open="open" v-model:view="view" @open-change="view = 'default'">
    <FamilyDrawerTrigger><Wallet :size="16" />Manage wallet</FamilyDrawerTrigger>
    <FamilyDrawerPortal>
      <FamilyDrawerOverlay />
      <FamilyDrawerContent>
        <FamilyDrawerClose />
        <FamilyDrawerAnimatedWrapper>
          <FamilyDrawerAnimatedContent>
            <template v-if="view === 'default'">
              <FamilyDrawerHeader
                :icon="Wallet"
                title="Studio wallet"
                description="Choose what you want to see."
              />
              <FamilyDrawerButton @click="view = 'activity'">View activity</FamilyDrawerButton>
              <FamilyDrawerSecondaryButton @click="open = false">Done</FamilyDrawerSecondaryButton>
            </template>
            <template v-else>
              <FamilyDrawerHeader
                :icon="History"
                title="Activity"
                description="Recent activity in your demo wallet."
              />
              <div style="display: grid; gap: 14px; padding: 6px 0 18px">
                <div
                  v-for="label in ['Workspace setup', 'Invite accepted', 'Report saved']"
                  :key="label"
                  class="cu-inline"
                >
                  <Check :size="16" />{{ label }}
                </div>
              </div>
              <FamilyDrawerSecondaryButton @click="view = 'default'"
                >Back to wallet</FamilyDrawerSecondaryButton
              >
            </template>
          </FamilyDrawerAnimatedContent>
        </FamilyDrawerAnimatedWrapper>
      </FamilyDrawerContent>
    </FamilyDrawerPortal>
  </FamilyDrawerRoot>
</template>
`;export{e as default};