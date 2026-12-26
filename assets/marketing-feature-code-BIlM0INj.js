var e=`<script lang="ts">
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
const networkPolicySnippet = \`const sandbox = await Sandbox.create({
\\tnetwork: {
\\t\\tpolicy: 'allow-all',
\\t}
});

// Install dependencies with full network access
await sandbox.runCommand({ cmd: 'npm', args: ['install'] });

// Lock down network before running untrusted code
await sandbox.setNetworkPolicy({
\\tpolicy: 'user-defined',
\\tallowedDomains: ['api.openai.com', '*.vercel.app'],
\\t// Credentials injected on egress - never in sandbox
\\ttransformations: [{
\\t\\tdomain: 'api.openai.com',
\\t\\theaders: { Authorization: 'Bearer $OPENAI_API_KEY' },
\\t}],
});\`
<\/script>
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
<\/script>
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
`;export{e as default};