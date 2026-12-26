var e=`<script setup lang="ts">
import {
  TextureCardStyled,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardDescription,
  TextureSeparator,
  TextureCardContent,
  TextureCardFooter,
  TextureButton,
} from 'cult-ui-vue'
import { Check } from '@lucide/vue'
import { ref } from 'vue'
const response = ref('')
<\/script>
<template>
  <TextureCardStyled style="width: min(100%, 328px)">
    <TextureCardHeader
      ><TextureCardTitle>Design review</TextureCardTitle
      ><TextureCardDescription>Friday · 10:30 – 11:00 AM</TextureCardDescription></TextureCardHeader
    >
    <TextureSeparator />
    <TextureCardContent
      ><div class="people">
        <span v-for="person in ['J', 'M', 'K']" :key="person">{{ person }}</span><small
          >+4 invited</small
        >
      </div></TextureCardContent
    >
    <TextureCardFooter
      ><TextureButton
        variant="secondary"
        size="sm"
        :aria-pressed="response === 'Declined'"
        @click="response = 'Declined'"
        >{{ response === 'Declined' ? 'Declined' : 'Decline' }}</TextureButton
      ><TextureButton size="sm" :aria-pressed="response === 'Accepted'" @click="response = 'Accepted'"
        ><Check :size="14" />{{ response === 'Accepted' ? 'Accepted' : 'Accept' }}</TextureButton
      ></TextureCardFooter
    >
  </TextureCardStyled>
</template>
<style scoped>
.people {
  display: flex;
  align-items: center;
  padding: 2px 0;
}
.people span {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 650;
  border: 2px solid var(--cu-surface);
  background: #b3ecd8;
  color: #194c47;
}
.people span + span {
  margin-left: -7px;
  background: #ffcfab;
  color: #6c362b;
}
.people span:nth-child(3) {
  background: #c4bafe;
  color: #513791;
}
.people small {
  margin-left: 10px;
  color: var(--cu-dim);
}
</style>
`;export{e as default};