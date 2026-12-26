<script setup lang="ts">
import { ref } from 'vue'
import { LightBoard } from './cult-ui/items/lightboard'
import { HaloSelect } from './cult-ui/items/halo-select'
import type { Prompt } from './cult-ui/items/prompt-library'
import type { Instruction } from './cult-ui/items/ai-instructions'
import Beam from './cult-ui/shadcn/BorderBeamButtonShadcn.vue'
import Copy from './cult-ui/shadcn/CopyButtonShadcn.vue'
import Picker from './cult-ui/shadcn/ColorPickerShadcn.vue'
import Prompts from './cult-ui/shadcn/PromptLibraryShadcn.vue'
import Instructions from './cult-ui/shadcn/InstructionsShadcn.vue'

const clicks = ref(0)
const color = ref('#007AFF')
const draft = ref('')
const selected = ref<string[]>([])
const city = ref('a')
const prompts = ref<Prompt[]>([
  { id: 'edit', title: 'Edit', description: 'Tidy copy', prompt: 'Fix spelling' },
  { id: 'explain', title: 'Explain', description: 'Teach', prompt: 'Explain this code' },
])
const instructions = ref<Instruction[]>([
  { id: 'brief', title: 'Concise', description: 'Keep it short', content: 'Short answers' },
])
</script>
<template>
  <main class="mx-auto grid max-w-sm justify-items-start gap-4 p-4">
    <Beam @click="clicks++">Continue {{ clicks }}</Beam>
    <Copy value="Clipboard check" />
    <Picker v-model="color" />
    <Prompts v-model:prompts="prompts" @insert="draft = $event" />
    <Instructions v-model="selected" v-model:instructions="instructions" />
    <output>{{ color }} / {{ draft }} / {{ selected.join(',') }}</output>
    <HaloSelect
      v-model="city"
      label="City"
      :items="[
        { value: 'a', label: 'Berlin' },
        { value: 'b', label: 'Lisbon' },
      ]"
    />
    <LightBoard text="12:34" font="7segment" paused />
    <div class="cu-inline">
      <button type="button" class="bg-primary text-primary-foreground rounded-lg px-6">
        Host utility
      </button>
    </div>
    <button type="button" class="cu-action">Primary</button>
    <button type="button" class="cu-action cu-subtle">Secondary</button>
    <div class="cu-surface">Card</div>
  </main>
</template>
