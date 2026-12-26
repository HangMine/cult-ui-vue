var e=`<script setup lang="ts">
import {
  Onboarding,
  OnboardingStep,
  OnboardingStepIndicator,
  OnboardingHeader,
  OnboardingNavigation,
  ChoiceGroup,
  ChoiceGroupItem,
  OnboardingFeatureCarousel,
  OnboardingFeatureCarouselItem,
  TipsList,
  TipsListItem,
} from 'cult-ui-vue'
import { ref } from 'vue'
import { LayoutTemplate, FolderPlus, Check } from '@lucide/vue'
const cards = [
  { icon: LayoutTemplate, name: 'Use a template' },
  { icon: FolderPlus, name: 'Start fresh' },
]
const choice = ref<string | null>(null),
  slide = ref(0),
  done = ref(false)
function restart() {
  done.value = false
  slide.value = 0
  choice.value = null
}
<\/script>
<template>
  <Onboarding
    v-if="!done"
    :total-steps="3"
    :max-step-value="1"
    v-model:step-value="slide"
    :can-go-next="(step) => step !== 2 || !!choice"
    @complete="done = true"
  >
    <OnboardingStepIndicator variant="pills" />
    <OnboardingStep :step="1">
      <OnboardingHeader title="Set up your studio" description="Two ways to begin." />
      <OnboardingFeatureCarousel v-model="slide" :total-items="2">
        <OnboardingFeatureCarouselItem v-for="(card, i) of cards" :key="i" :index="i">
          <component :is="card.icon" :size="25" />{{ card.name }}
        </OnboardingFeatureCarouselItem>
      </OnboardingFeatureCarousel>
    </OnboardingStep>
    <OnboardingStep :step="2">
      <OnboardingHeader title="Who is joining?" description="Select a team size to continue." />
      <ChoiceGroup name="studio" v-model="choice"
        ><ChoiceGroupItem value="Solo">Just me</ChoiceGroupItem
        ><ChoiceGroupItem value="Team">A team</ChoiceGroupItem></ChoiceGroup
      >
    </OnboardingStep>
    <OnboardingStep :step="3"
      ><OnboardingHeader title="All set" :description="choice + ' workspace'" />
      <TipsList title="Try this next"
        ><TipsListItem :number="1">Give the space a name.</TipsListItem
        ><TipsListItem :number="2">Add your first project.</TipsListItem></TipsList
      >
    </OnboardingStep>
    <OnboardingNavigation complete-label="Finish" />
  </Onboarding>
  <button v-else class="cu-action" @click="restart"><Check :size="17" />Started · Restart</button>
</template>
`;export{e as default};