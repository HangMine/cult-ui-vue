var e=`<script setup lang="ts">
import {
  HaloTabs,
  HaloTabsContent,
  HaloTabsIndicator,
  HaloTabsList,
  HaloTabsTrigger,
} from 'cult-ui-vue'
const tabs = [
  { id: 'profile', label: 'Profile', text: 'Manage your public information.' },
  { id: 'security', label: 'Security', text: 'Control access to your account.' },
  { id: 'billing', label: 'Billing', text: 'Review invoices and payments.' },
]
<\/script>
<template>
  <HaloTabs default-value="profile" style="min-width: 220px">
    <HaloTabsList aria-label="Settings" variant="pill">
      <HaloTabsIndicator variant="pill" />
      <HaloTabsTrigger v-for="t in tabs" :key="t.id" :value="t.id">{{ t.label }}</HaloTabsTrigger>
    </HaloTabsList>
    <HaloTabsContent v-for="t in tabs" :key="t.id" :value="t.id">{{ t.text }}</HaloTabsContent>
  </HaloTabs>
</template>
`;export{e as default};