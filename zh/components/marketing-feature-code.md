# Marketing Feature Code · Cult UI Vue

并排展示网络策略功能与代码示例，说明如何在产品页中组织技术内容。

只需要组件时安装 marketing-feature-code.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（marketing-feature-code-demo.json），一起安装示例和所需依赖。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/marketing-feature-code/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/marketing-feature-code.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/marketing-feature-code-demo.json)

## 安装与依赖

在 Vite 中安装这份源码时，请把 jsx() 加入 vite.config.ts 的 plugins，保留已有配置。

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/marketing-feature-code.json
```

`src/cult-ui/items/marketing-feature-code.ts`

Vite · `src/App.vue`

```ts
import { NetworkPolicySection } from './cult-ui/items/marketing-feature-code'
```

```vue
<script setup lang="ts">
import { NetworkPolicySection } from './cult-ui/items/marketing-feature-code'
</script>
<template>
  <NetworkPolicySection />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { NetworkPolicySection } from '~~/src/cult-ui/items/marketing-feature-code'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/marketing-feature-code`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { NetworkPolicySection } from 'cult-ui-vue/marketing-feature-code'
import 'cult-ui-vue/styles/marketing-feature-code.css'
```

```vue
<script setup lang="ts">
import 'cult-ui-vue/styles/marketing-feature-code.css'
import { NetworkPolicySection } from 'cult-ui-vue/marketing-feature-code'
</script>
<template>
  <NetworkPolicySection />
</template>
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `highlight.js@11.13.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/marketing-feature-code-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./marketing-feature-code-demo.json
```

`src/cult-ui/examples/marketing-feature-code.vue`

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import NetworkPolicySectionDemo from './cult-ui/examples/marketing-feature-code.vue'
</script>

<template>
  <NetworkPolicySectionDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import NetworkPolicySectionDemo from '~~/src/cult-ui/examples/marketing-feature-code.vue'
</script>

<template>
  <NetworkPolicySectionDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

## API

### `NetworkPolicySection`
- `features?: NetworkPolicyFeature[]`
- `title?: string`
- `eyebrow?: string`
- `description?: string`
- `code?: string`
- `language?: string`
- `#eyebrow`
- `#title`
- `#description`
- `#default`

### `NetworkPolicy`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyContainer`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyHeader`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyEyebrow`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyGrid`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyFeatures`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyFeatureItem`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyFeatureIcon`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyFeatureText`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyFeatureTitle`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyFeatureDescription`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyCode`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyCodeLine`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyKeyword`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyMethod`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyString`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyComment`
- `as?: string | Component<any, any, any, ComputedOptions, MethodOptions, {}, any>`
- `#default`

### `NetworkPolicyCodeBlock`
- `codeToCopy?: string`
- `#default`

## 示例代码

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { NetworkPolicySection } from './cult-ui/items/marketing-feature-code'
</script>
<template>
  <NetworkPolicySection />
</template>
```

## 组件源码 · `marketing-feature-code.vue`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```vue
<script lang="ts">
export {
  NetworkPolicy,
  NetworkPolicyContainer,
  NetworkPolicyHeader,
  NetworkPolicyEyebrow,
  NetworkPolicyTitle,
  NetworkPolicyDescription,
  NetworkPolicyGrid,
  NetworkPolicyFeatures,
  NetworkPolicyFeatureItem,
  NetworkPolicyFeatureIcon,
  NetworkPolicyFeatureText,
  NetworkPolicyFeatureTitle,
  NetworkPolicyFeatureDescription,
  NetworkPolicyCode,
  NetworkPolicyCodeLine,
  NetworkPolicyKeyword,
  NetworkPolicyMethod,
  NetworkPolicyString,
  NetworkPolicyComment,
  NetworkPolicyCodeBlock,
} from '../shared/network-policy'
import { type Component } from 'vue'
import { Lock, Globe, RefreshCw, ShieldCheck } from '@lucide/vue'
interface NetworkPolicyFeature {
  icon: Component
  title: string
  description: string
}
const defaultFeatures: NetworkPolicyFeature[] = [
  {
    icon: ShieldCheck,
    title: 'Dynamic policies',
    description: 'allow-all, deny-all, or user-defined rules',
  },
  {
    icon: Lock,
    title: 'Credentials injected on egress',
    description: 'never enter sandbox scope',
  },
  {
    icon: Globe,
    title: 'Domain-based allowlists',
    description: 'with wildcard support',
  },
  {
    icon: RefreshCw,
    title: 'Live policy updates',
    description: 'without restarting processes',
  },
]
const networkPolicySnippet = `const sandbox = await Sandbox.create({
\tnetwork: {
\t\tpolicy: 'allow-all',
\t}
});

// Install dependencies with full network access
await sandbox.runCommand({ cmd: 'npm', args: ['install'] });

// Lock down network before running untrusted code
await sandbox.setNetworkPolicy({
\tpolicy: 'user-defined',
\tallowedDomains: ['api.openai.com', '*.vercel.app'],
\t// Credentials injected on egress - never in sandbox
\ttransformations: [{
\t\tdomain: 'api.openai.com',
\t\theaders: { Authorization: 'Bearer $OPENAI_API_KEY' },
\t}],
});`
</script>
<script setup lang="ts">
import {
  NetworkPolicy,
  NetworkPolicyContainer,
  NetworkPolicyHeader,
  NetworkPolicyEyebrow,
  NetworkPolicyTitle,
  NetworkPolicyDescription,
  NetworkPolicyGrid,
  NetworkPolicyFeatures,
  NetworkPolicyFeatureItem,
  NetworkPolicyFeatureIcon,
  NetworkPolicyFeatureText,
  NetworkPolicyFeatureTitle,
  NetworkPolicyFeatureDescription,
  NetworkPolicyCode,
  NetworkPolicyCodeBlock,
} from '../shared/network-policy'
import { highlightCode } from '../shared/highlight'
const {
  features = defaultFeatures,
  title = 'Network firewall with credentials brokering',
  eyebrow = 'Enterprise-grade security',
  description = 'Control outbound traffic with policies you can update at runtime. A broker adds credentials to approved requests outside the sandbox.',
  code = networkPolicySnippet,
  language = 'typescript',
} = defineProps<{
  features?: NetworkPolicyFeature[]
  title?: string
  eyebrow?: string
  description?: string
  code?: string
  language?: string
}>()
</script>
<template>
  <NetworkPolicy
    ><NetworkPolicyContainer>
      <NetworkPolicyHeader>
        <NetworkPolicyEyebrow
          ><slot name="eyebrow"><Lock :size="15" />{{ eyebrow }}</slot></NetworkPolicyEyebrow
        >
        <NetworkPolicyTitle
          ><slot name="title">{{ title }}</slot></NetworkPolicyTitle
        >
        <NetworkPolicyDescription
          ><slot name="description">{{ description }}</slot></NetworkPolicyDescription
        >
      </NetworkPolicyHeader>
      <NetworkPolicyGrid>
        <NetworkPolicyFeatures>
          <NetworkPolicyFeatureItem v-for="feature in features" :key="feature.title">
            <NetworkPolicyFeatureIcon
              ><component :is="feature.icon" :size="17" :stroke-width="1.6"
            /></NetworkPolicyFeatureIcon>
            <NetworkPolicyFeatureText
              ><NetworkPolicyFeatureTitle>{{ feature.title }}</NetworkPolicyFeatureTitle>
              <NetworkPolicyFeatureDescription>{{
                feature.description
              }}</NetworkPolicyFeatureDescription></NetworkPolicyFeatureText
            >
          </NetworkPolicyFeatureItem>
        </NetworkPolicyFeatures>
        <NetworkPolicyCodeBlock :code-to-copy="code"
          ><slot
            ><NetworkPolicyCode
              ><code v-html="highlightCode(code, language)" /></NetworkPolicyCode></slot
        ></NetworkPolicyCodeBlock>
      </NetworkPolicyGrid> </NetworkPolicyContainer
  ></NetworkPolicy>
</template>
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
