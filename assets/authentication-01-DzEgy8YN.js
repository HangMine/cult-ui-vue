var e=`<script lang="ts">
export const description =
  "A simple login form with email and password. The submit button says 'Sign in'."
export const iframeHeight = '600px'
export const containerClassName = 'w-full h-screen flex items-center justify-center px-4'
<\/script>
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
<\/script>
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
`;export{e as default};