# Popover Form · Cult UI Vue

Write a message in a compact popup form and preview the local success state.

Install popover-form.json to use the component in your own layout. Choose Include demo (popover-form-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/popover-form/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/popover-form.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/popover-form-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/popover-form.json
```

`src/cult-ui/items/popover-form.ts`

Vite · `src/App.vue`

```ts
import { PopoverForm } from './cult-ui/items/popover-form'
```

```vue
<script setup lang="ts">
import { PopoverForm } from './cult-ui/items/popover-form'
</script>

<template>
  <PopoverForm title="New note" show-close-button>
    <template #default="{ close }">
      <textarea aria-label="Note" placeholder="Write a note" />
      <button @click="close">Close</button>
    </template>
  </PopoverForm>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { PopoverForm } from '~~/src/cult-ui/items/popover-form'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/popover-form`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { PopoverForm } from 'cult-ui-vue/popover-form'
import 'cult-ui-vue/styles/popover-form.css'
```

```vue
<script setup lang="ts">
import { PopoverForm } from 'cult-ui-vue/popover-form'
import 'cult-ui-vue/styles/popover-form.css'
</script>

<template>
  <PopoverForm title="New note" show-close-button>
    <template #default="{ close }">
      <textarea aria-label="Note" placeholder="Write a note" />
      <button @click="close">Close</button>
    </template>
  </PopoverForm>
</template>
```

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `@vueuse/core@^15.1.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/popover-form-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./popover-form-demo.json
```

`src/cult-ui/examples/popover-form.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import PopoverFormDemo from './cult-ui/examples/popover-form.vue'
</script>

<template>
  <PopoverFormDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import PopoverFormDemo from '~~/src/cult-ui/examples/popover-form.vue'
</script>

<template>
  <PopoverFormDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `PopoverForm`
- `open?: boolean`
- `modelValue?: boolean`
- `defaultOpen?: boolean`
- `setOpen?: ((value: boolean) => void)`
- `title?: string`
- `showSuccess?: boolean`
- `width?: string`
- `height?: string`
- `showCloseButton?: boolean`
- `@update:modelValue (v: boolean) => void`
- `@update:open (v: boolean) => void`
- `@openChange (v: boolean) => void`
- `#trigger`
- `#successChild { close }`
- `#success { close }`
- `#openChild { close }`
- `#default { close }`

### `PopoverFormButton`
- `text?: string`
- `loading?: boolean`
- `#default`

### `PopoverFormSuccess`
- `title?: string`
- `description?: string`

### `PopoverFormSeparator`
- `height?: number`
- `width?: string | number`

### `PopoverFormCutOutLeftIcon`
- `width?: number`
- `height?: number`

### `PopoverFormCutOutRightIcon`
- `width?: number`
- `height?: number`

### `PopoverFormCutOutTopIcon`
- `width?: number`
- `height?: number`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { PopoverForm, PopoverFormSeparator, PopoverFormButton } from './cult-ui/items/popover-form'
import { ref } from 'vue'
const open = ref(false),
  success = ref(false),
  message = ref('')
function save() {
  message.value = ''
  success.value = true
}
</script>
<template>
  <PopoverForm
    v-model:open="open"
    title="Leave a message"
    show-close-button
    :show-success="success"
    @open-change="success = false"
  >
    <form @submit.prevent="save">
      <textarea
        v-model="message"
        class="cu-note-textarea"
        aria-label="Message"
        placeholder="Let us know…"
        required
      />
      <PopoverFormSeparator />
      <div style="display: flex; justify-content: flex-end; margin-top: 10px">
        <PopoverFormButton text="Save note" :loading="false" />
      </div>
    </form>
  </PopoverForm>
</template>
```

## Component source · `popover-form.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export * from '../shared/feedback'
</script>
<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
import { useTemplateRef, nextTick, watch } from 'vue'
import { X } from '@lucide/vue'
import { PopoverFormSuccess, PopoverFormCutOutTopIcon } from '../shared/feedback'
import { useControllable } from '../shared/model'
const props = withDefaults(
  defineProps<{
    open?: boolean
    modelValue?: boolean
    defaultOpen?: boolean
    setOpen?: (value: boolean) => void
    title?: string
    showSuccess?: boolean
    width?: string
    height?: string
    showCloseButton?: boolean
  }>(),
  {
    open: undefined,
    modelValue: undefined,
    defaultOpen: false,
    title: 'Feedback',
    width: '364px',
    height: '192px',
  },
)
const emit = defineEmits<{
  'update:open': [v: boolean]
  'update:modelValue': [v: boolean]
  openChange: [v: boolean]
}>()
const value = useControllable(
  () => props.open ?? props.modelValue,
  props.defaultOpen,
  (v) => {
    props.setOpen?.(v)
    emit('update:open', v)
    emit('update:modelValue', v)
    emit('openChange', v)
  },
)
const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')
const sheet = useTemplateRef('sheet')
watch(
  () => props.showSuccess,
  (success) => {
    if (value.value && success) nextTick(() => sheet.value?.focus({ preventScroll: true }))
  },
)
function close() {
  value.value = false
}
onClickOutside(root, () => {
  if (value.value) close()
})
watch(value, (v) => {
  const restore = root.value?.contains(document.activeElement)
  nextTick(() => {
    if (v) root.value?.querySelector<HTMLElement>('input,textarea,[autofocus]')?.focus()
    else if (restore) trigger.value?.focus()
  })
})
</script>
<template>
  <div
    ref="root"
    class="cu-form-popover"
    :style="{ width, maxWidth: '100%' }"
    @keydown.esc.stop="close"
  >
    <button
      ref="trigger"
      type="button"
      class="cu-action cu-subtle"
      @click="value = true"
      :aria-expanded="value"
      :inert="value"
      :style="{ visibility: value ? 'hidden' : 'visible' }"
    >
      <slot name="trigger">{{ title }}</slot>
    </button>
    <Transition name="cu-feedback">
      <div
        v-if="value"
        ref="sheet"
        tabindex="-1"
        class="cu-form-sheet"
        role="dialog"
        :aria-label="title"
        :style="{ minHeight: height }"
      >
        <PopoverFormCutOutTopIcon />
        <div class="cu-note-head">
          <strong v-if="!showSuccess">{{ title }}</strong><span v-else />
          <button
            v-if="showCloseButton"
            type="button"
            class="cu-icon-btn"
            aria-label="Close"
            @click="close"
          >
            <X :size="15" />
          </button>
        </div>
        <slot v-if="showSuccess" name="successChild" :close="close"
          ><slot name="success" :close="close"><PopoverFormSuccess /></slot
        ></slot>
        <slot v-else name="openChild" :close="close"><slot :close="close" /></slot>
      </div>
    </Transition>
  </div>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
