var e=`<script setup lang="ts">
import {
  Expandable,
  ExpandableCard,
  ExpandableCardHeader,
  ExpandableContent,
  ExpandableCardFooter,
  ExpandableTrigger,
} from 'cult-ui-vue'
import { ref } from 'vue'
import { ChevronDown, Box } from '@lucide/vue'
const expanded = ref(false)
const info = { Carrier: 'Express', Arrival: 'Friday, 12:00', Packages: '2 of 2' }
<\/script>
<template>
  <Expandable v-model:expanded="expanded" expand-direction="both">
    <ExpandableCard :collapsed-size="{ width: 306 }" :expanded-size="{ width: 410 }">
      <ExpandableCardHeader
        ><div style="display: flex; align-items: center; gap: 11px">
          <div class="stamp"><Box :size="20" /></div>
          <div>
            <b>Order #4821</b>
            <div style="color: var(--cu-dim); margin-top: 3px; font-size: 13px">In transit</div>
          </div>
        </div></ExpandableCardHeader
      >
      <ExpandableContent preset="slide-up" stagger>
        <div v-for="(value, key) in info" :key="key" class="receipt">
          <span>{{ key }}</span><b>{{ value }}</b>
        </div>
      </ExpandableContent>
      <ExpandableCardFooter
        ><ExpandableTrigger class="cu-action cu-subtle" style="width: 100%"
          >{{ expanded ? 'Hide details' : 'Track shipment'
          }}<ChevronDown
            :size="15"
            :style="{ transform: expanded ? 'rotate(180deg)' : 'none' }" /></ExpandableTrigger
      ></ExpandableCardFooter>
    </ExpandableCard>
  </Expandable>
</template>
<style scoped>
.stamp {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  background: #e1f7ec;
  color: #14634e;
  border-radius: 13px;
}
.receipt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  padding: 10px 0;
  gap: 12px;
  border-top: 1px solid var(--cu-line);
}
.receipt span {
  color: var(--cu-dim);
}
</style>
`;export{e as default};