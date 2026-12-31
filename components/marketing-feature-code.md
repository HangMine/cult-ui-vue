# Marketing Feature Code · Cult UI Vue

Present network policy features alongside a code example in a two-part section.

Install marketing-feature-code.json to use the component in your own layout. Choose Include demo (marketing-feature-code-demo.json) to get the Vue example and its dependencies too.

An independent Vue 3 port of Cult UI. Examples use TypeScript. The original project uses React.

[Live example](https://hangmine.github.io/cult-ui-vue/components/marketing-feature-code/) · [Source JSON](https://hangmine.github.io/cult-ui-vue/r/marketing-feature-code.json) · [Source with example](https://hangmine.github.io/cult-ui-vue/r/marketing-feature-code-demo.json)

## Installation and dependencies

For source installs in Vite, add jsx() to the plugins in vite.config.ts. Keep your existing settings.

```sh
npm install -D @vitejs/plugin-vue-jsx
```

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import jsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({ plugins: [vue(), jsx()] })
```

Run in a project initialized with shadcn-vue. The entry includes its styles.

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

[Namespace and MCP guide](https://hangmine.github.io/cult-ui-vue/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/marketing-feature-code`

### Package archive

Save [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) in the project root and run the following command.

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

### Source with demo

`Vue ^3.5.22` · `@lucide/vue@^1.96.0` · `highlight.js@11.13.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/marketing-feature-code-demo.json
```

Alternatively, save the demo JSON at the project root and run this command.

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

### Empty license files after an earlier install?

[Download the repair kit](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · If an earlier install left empty .txt files in src/cult-ui, extract the ZIP and open its folder. Replace the path below with your project root. Run with Node 24.18 to preview, then append --apply to fill only the listed empty notices. Existing text and code stay intact.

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

## Example

After installing the source with demo, paste this editable example into src/App.vue in Vite.

```vue
<script setup lang="ts">
import { NetworkPolicySection } from './cult-ui/items/marketing-feature-code'
</script>
<template>
  <NetworkPolicySection />
</template>
```

## Component source · `marketing-feature-code.vue`

This is the primary implementation. The source JSON includes related styles and local imports.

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

MIT · [Credits](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
