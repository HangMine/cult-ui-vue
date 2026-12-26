<script setup lang="ts">
import { computed, ref, useId, useTemplateRef, watch } from 'vue'
import { Button } from '@/registry/default/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/registry/default/ui/command'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/registry/default/ui/dialog'
import { Input } from '@/registry/default/ui/input'
import { PopoverContent, PopoverTrigger } from '@/registry/default/ui/popover'
import { Textarea } from '@/registry/default/ui/textarea'
import type { LibraryContext } from '../shared/library'

const props = defineProps<{
  state: LibraryContext
  kind: 'prompt' | 'instruction'
  label?: string
}>()

const multi = computed(() => props.kind === 'instruction')
const title = computed(() => props.label ?? (multi.value ? 'Instructions' : 'Prompt library'))
const id = useId()
const trigger = useTemplateRef('trigger')
const name = ref('')
const body = ref('')
const valid = computed(() => Boolean(name.value.trim() && body.value.trim()))
const custom = computed(() => props.state.items.filter((entry) => entry.isCustom))

watch(
  () => props.state.createDialogOpen,
  (open) => {
    if (open) {
      name.value = ''
      body.value = ''
    }
  },
)

function save() {
  if (!valid.value) return
  const text = body.value.trim()
  props.state.addCustom({
    title: name.value.trim(),
    description: text.slice(0, 96),
    ...(multi.value ? { content: text } : { prompt: text }),
  })
  props.state.setCreateDialogOpen(false)
}

function returnFocus(event: Event) {
  event.preventDefault()
  trigger.value?.querySelector('button')?.focus()
}
</script>

<template>
  <!-- The Cult UI root provides the Reka PopoverRoot and owns the controlled state. -->
  <span ref="trigger" class="inline-flex">
    <PopoverTrigger as-child>
      <Button type="button" variant="outline">
        {{ title }}
        <span
          v-if="multi && state.activeIds.length"
          class="rounded-full bg-secondary px-2 text-xs text-secondary-foreground"
        >
          {{ state.activeIds.length }}
        </span>
      </Button>
    </PopoverTrigger>
  </span>
  <PopoverContent
    :aria-label="title"
    :collision-padding="12"
    class="max-h-[var(--reka-popover-content-available-height)] w-80 max-w-[calc(100vw-24px)] gap-0 overflow-y-auto p-0"
    @close-auto-focus="state.createDialogOpen && $event.preventDefault()"
  >
    <Command
      :multiple="multi"
      :model-value="multi ? state.activeIds : (state.lastSelectedId ?? '')"
      :aria-label="title"
    >
      <CommandInput :aria-label="'Search ' + kind + 's'" :placeholder="'Search ' + kind + 's…'" />
      <CommandList :aria-label="title" class="max-h-[min(40dvh,18rem)]">
        <CommandEmpty>No {{ kind }}s found.</CommandEmpty>
        <CommandGroup>
          <CommandItem
            v-for="item in state.items"
            :key="item.id"
            :value="item.id"
            @select.prevent="state.selectPrompt(item)"
          >
            <span class="grid min-w-0 gap-0.5">
              <span class="truncate font-medium">{{ item.title }}</span>
              <span class="truncate text-xs opacity-80">{{ item.description }}</span>
              <span class="sr-only">{{ item.category }} {{ item.prompt ?? item.content }}</span>
            </span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
    <div v-if="state.error && state.preview" class="p-3">
      <p role="alert" class="text-sm text-destructive">{{ state.error }}</p>
      <Textarea
        readonly
        aria-label="Copy manually"
        :model-value="state.preview?.prompt ?? state.preview?.content"
      />
    </div>
    <div class="border-t p-2">
      <Button class="w-full" type="button" variant="secondary" @click="state.setCreateDialogOpen(true)">
        New {{ kind }}
      </Button>
      <details v-if="custom.length" class="mt-2 max-h-[25dvh] overflow-y-auto text-sm">
        <summary class="cursor-pointer">Manage custom {{ kind }}s</summary>
        <div v-for="item in custom" :key="item.id" class="mt-1 flex items-center justify-between gap-2">
          <span class="truncate">{{ item.title }}</span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            :aria-label="'Remove ' + item.title"
            @click="state.removeCustom(item.id)"
          >
            Remove
          </Button>
        </div>
      </details>
    </div>
  </PopoverContent>
  <Dialog :open="state.createDialogOpen" @update:open="state.setCreateDialogOpen">
    <DialogContent class="max-h-[90dvh] overflow-y-auto" @close-auto-focus="returnFocus">
      <DialogHeader>
        <DialogTitle>New {{ kind }}</DialogTitle>
        <DialogDescription>Add a reusable {{ kind }} to your library.</DialogDescription>
      </DialogHeader>
      <form class="grid gap-4" @submit.prevent="save">
        <div class="grid gap-1.5">
          <label :for="id + '-name'" class="text-sm font-medium">Title</label>
          <Input
            :id="id + '-name'"
            :model-value="name"
            required
            autocomplete="off"
            @update:model-value="name = String($event)"
          />
        </div>
        <div class="grid gap-1.5">
          <label :for="id + '-body'" class="text-sm font-medium">Content</label>
          <Textarea
            :id="id + '-body'"
            :model-value="body"
            required
            :rows="4"
            @update:model-value="body = String($event)"
          />
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" @click="state.setCreateDialogOpen(false)"
            >Cancel</Button
          >
          <Button type="submit" :disabled="!valid">Save {{ kind }}</Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
