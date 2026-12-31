# Authentication · Cult UI Vue

Try sign-in form validation with fictional details. This local demo sends and stores nothing.

Install authentication-01.json to use the component in your own layout. Choose Include demo (authentication-01-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/authentication-01/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/authentication-01.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/authentication-01-demo.json)

## Installation and dependencies

Run in a project initialized with shadcn-vue. The entry includes its styles.

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/authentication-01.json
```

`src/cult-ui/items/authentication-01.ts`

Vite · `src/App.vue`

```ts
import { LoginForm } from './cult-ui/items/authentication-01'
```

```vue
<script setup lang="ts">
import { LoginForm } from './cult-ui/items/authentication-01'
import { ref } from 'vue'
const checked = ref(false)
</script>
<template>
  <LoginForm
    title="Sign in"
    description="Local demo. Use fictional details only. Nothing is sent or stored."
    @submit="checked = true"
  >
    <span v-if="checked" role="status" style="font-size: 13px"
      >Form validated locally. Password cleared.</span
    >
  </LoginForm>
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { LoginForm } from '~~/src/cult-ui/items/authentication-01'
```

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/authentication-01`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { LoginForm } from 'cult-ui-vue/authentication-01'
import 'cult-ui-vue/styles/authentication-01.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/authentication-01.css'
import { LoginForm } from 'cult-ui-vue/authentication-01'
import { ref } from 'vue'
const checked = ref(false)
</script>
<template>
  <LoginForm
    title="Sign in"
    description="Local demo. Use fictional details only. Nothing is sent or stored."
    @submit="checked = true"
  >
    <span v-if="checked" role="status" style="font-size: 13px"
      >Form validated locally. Password cleared.</span
    >
  </LoginForm>
</template>
```

### Source with demo

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/authentication-01-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

```sh
npx shadcn-vue@2.9.0 add ./authentication-01-demo.json
```

`src/cult-ui/examples/authentication-01.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import LoginFormDemo from './cult-ui/examples/authentication-01.vue'
</script>

<template>
  <LoginFormDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import LoginFormDemo from '~~/src/cult-ui/examples/authentication-01.vue'
</script>

<template>
  <LoginFormDemo />
</template>
```

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `LoginForm`
- `title?: string`
- `description?: string`
- `submitLabel?: string`
- `busy?: boolean`
- `error?: string`
- `@submit (fields: { email: string; password: string; }) => void`
- `#default`

### `Authentication01`
- `title?: string`
- `description?: string`
- `submitLabel?: string`
- `busy?: boolean`
- `error?: string`
- `@submit (fields: { email: string; password: string; }) => void`
- `#default`

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { LoginForm } from './cult-ui/items/authentication-01'
import { ref } from 'vue'
const checked = ref(false)
</script>
<template>
  <LoginForm
    title="Sign in"
    description="Local demo. Use fictional details only. Nothing is sent or stored."
    @submit="checked = true"
  >
    <span v-if="checked" role="status" style="font-size: 13px"
      >Form validated locally. Password cleared.</span
    >
  </LoginForm>
</template>
```

## Component source · `authentication-01.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

```vue
<script lang="ts">
export const description =
  "A simple login form with email and password. The submit button says 'Sign in'."
export const iframeHeight = '600px'
export const containerClassName = 'w-full h-screen flex items-center justify-center px-4'
</script>
<script setup lang="ts">
import { ref, useId } from 'vue'
import {
  TextureCard,
  TextureCardHeader,
  TextureCardTitle,
  TextureCardDescription,
  TextureCardContent,
  TextureCardFooter,
} from './texture-card'
const {
  title = 'Login',
  description: loginDescription = 'Enter your email below to log in to your account.',
  submitLabel = 'Sign in',
  busy = false,
  error,
} = defineProps<{
  title?: string
  description?: string
  submitLabel?: string
  busy?: boolean
  error?: string
}>()
const emit = defineEmits<{ submit: [fields: { email: string; password: string }] }>()
const formId = useId()
const email = ref('')
const password = ref('')
function submit() {
  if (busy) return
  emit('submit', { email: email.value.trim(), password: password.value })
  password.value = ''
}
</script>
<template>
  <TextureCard class="cu-login">
    <form method="post" :aria-labelledby="formId + '-title'" :aria-busy="busy" @submit.prevent="submit">
      <TextureCardHeader>
        <TextureCardTitle :id="formId + '-title'">{{ title }}</TextureCardTitle>
        <TextureCardDescription>{{ loginDescription }}</TextureCardDescription>
      </TextureCardHeader>
      <TextureCardContent>
        <div>
          <label :for="formId + '-email'">Email</label>
          <input
            :id="formId + '-email'"
            v-model.trim="email"
            type="email"
            placeholder="m@example.com"
            inputmode="email"
            autocomplete="username"
            required
          />
        </div>
        <div>
          <label :for="formId + '-password'">Password</label>
          <input
            :id="formId + '-password'"
            v-model="password"
            type="password"
            autocomplete="current-password"
            :aria-invalid="!!error"
            :aria-describedby="error ? formId + '-error' : undefined"
            required
          />
        </div>
        <p v-if="error" :id="formId + '-error'" role="alert">{{ error }}</p>
        <slot />
      </TextureCardContent>
      <TextureCardFooter
        ><button class="cu-action" type="submit" :disabled="busy">
          <span v-if="busy" aria-hidden="true" class="cu-spinner" />{{ submitLabel }}
        </button></TextureCardFooter
      >
    </form>
  </TextureCard>
</template>
```

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
