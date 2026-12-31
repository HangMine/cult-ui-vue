# Authentication · Cult UI Vue

使用虚构信息试用登录表单校验，示例只在本地运行，输入内容不会发送或保存。

只需要组件时安装 authentication-01.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（authentication-01-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/authentication-01/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/authentication-01.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/authentication-01-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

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

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/authentication-01`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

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

### 含示例的源码

`Vue ^3.5.22`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/authentication-01-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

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

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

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

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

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

## 组件源码 · `authentication-01.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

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

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
