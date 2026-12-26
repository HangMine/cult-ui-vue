<script setup lang="ts">
import { ref } from 'vue'
import { HaloButton, HaloSwitch, type HaloButtonProps } from 'cult-ui-vue'
import { LightBoard } from 'cult-ui-vue/lightboard'
import { HaloTabs, HaloTabsList, HaloTabsTrigger, HaloTabsContent } from 'cult-ui-vue/halo-tabs'
import { AnalyticsHero } from 'cult-ui-vue/marketing-hero-analytics'
import { TerminalAnimationRoot, TerminalAnimationOutput } from 'cult-ui-vue/terminal-animation'
import { WizardExpandable } from 'cult-ui-vue/wizard-expandable'
import 'cult-ui-vue/style.css'
const tabs = [{ label: 'Demo', command: 'preview', lines: [{ text: 'ready' }] }]
const steps = [{ id: 'custom', title: 'Slot preview' }]
const on = ref(false)
const props: HaloButtonProps = { label: 'Toggle preview', type: 'button' }
</script>
<template>
  <main>
    <h1>Vue package consumer</h1>
    <HaloButton v-bind="props" @click="on = !on" />
    <HaloSwitch v-model="on" aria-label="Enabled" />
    <LightBoard :text="on ? 'ACTIVE' : 'READY'" :light-size="6" paused />
    <HaloTabs default-value="a">
      <HaloTabsList aria-label="Features">
        <HaloTabsTrigger value="a">Profile</HaloTabsTrigger>
        <HaloTabsTrigger value="b">Billing</HaloTabsTrigger>
      </HaloTabsList>
      <HaloTabsContent value="a">Local profile</HaloTabsContent>
      <HaloTabsContent value="b">Second panel</HaloTabsContent>
    </HaloTabs>
    <AnalyticsHero title="Sample traffic" :data="on ? [{ label: 'Today', value: 10 }] : []" />
    <TerminalAnimationRoot :tabs="tabs">
      <TerminalAnimationOutput>
        <template #renderLine="{ line, index, visible }">
          <output id="terminal-slot" :class="{ visible }"
            >{{ index + 1 }} · {{ line.text.toUpperCase() }}</output
          >
        </template>
      </TerminalAnimationOutput>
    </TerminalAnimationRoot>
    <WizardExpandable :steps="steps" active-step="custom" expanded>
      <template #custom="{ step, activeIndex }">
        <output id="step-slot">{{ activeIndex + 1 }} · {{ step.title }}</output>
      </template>
    </WizardExpandable>
  </main>
</template>
