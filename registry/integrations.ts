// Each block is opt-in. The original item and its demo keep working without Tailwind.
export const integrations: Readonly<Record<string, string>> = {
  'border-beam-button': 'BorderBeamButtonShadcn',
  'color-picker': 'ColorPickerShadcn',
  'copy-button': 'CopyButtonShadcn',
  'prompt-library': 'PromptLibraryShadcn',
  'ai-instructions': 'InstructionsShadcn',
}

export function blockFiles(id: string) {
  if (!Object.hasOwn(integrations, id)) return []
  const files = [integrations[id] + '.vue']
  if (id === 'prompt-library' || id === 'ai-instructions') files.push('LibraryPanel.vue')
  return files
}
