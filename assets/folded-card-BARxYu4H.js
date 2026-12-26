var e=`<script setup lang="ts">
import {
  FoldedCard,
  FoldedCardFold,
  FoldedCardBorder,
  FoldedCardPreview,
  FoldedCardGrid,
  FoldedCardFooter,
  FoldedCardHeading,
  FoldedCardTitle,
  FoldedCardBadge,
  FoldedCardDescription,
} from 'cult-ui-vue'
import { CheckCheck } from '@lucide/vue'
<\/script>
<template>
  <FoldedCard style="width: min(100%, 340px)">
    <FoldedCardFold /><FoldedCardBorder />
    <FoldedCardPreview>
      <FoldedCardGrid :rows="5" :columns="7" />
      <div class="thread">
        <span>Ready to ship?</span><span>All checks passed <CheckCheck :size="15" /></span>
      </div>
    </FoldedCardPreview>
    <FoldedCardFooter
      ><FoldedCardHeading
        ><FoldedCardTitle>Team chat</FoldedCardTitle
        ><FoldedCardBadge>New</FoldedCardBadge></FoldedCardHeading
      >
      <FoldedCardDescription>Keep everyone in the loop.</FoldedCardDescription></FoldedCardFooter
    >
  </FoldedCard>
</template>
<style scoped>
.thread {
  display: grid;
  position: relative;
  justify-items: start;
  gap: 12px;
  width: 80%;
}
.thread span {
  background: var(--cu-surface);
  color: var(--cu-ink);
  padding: 10px 14px;
  border-radius: 18px 18px 18px 3px;
  font-size: 13px;
  box-shadow: var(--cu-shadow);
}
.thread span + span {
  justify-self: end;
  color: white;
  background: #346de9;
  display: flex;
  gap: 6px;
  align-items: center;
  border-radius: 18px 18px 3px 18px;
}
</style>
`;export{e as default};