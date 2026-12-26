import { type Slot, type SlotsType, defineComponent } from 'vue'
import { part } from './primitive'
import CopyButton from '../components/copy-button.vue'
export const NetworkPolicy = part('NetworkPolicy', 'section', 'cu-network-policy', {
  'data-slot': 'network-policy',
})
export const NetworkPolicyContainer = part(
  'NetworkPolicyContainer',
  'div',
  'cu-network-policy-container',
  { 'data-slot': 'network-policy-container' },
)
export const NetworkPolicyHeader = part('NetworkPolicyHeader', 'header', 'cu-network-policy-header', {
  'data-slot': 'network-policy-header',
})
export const NetworkPolicyEyebrow = part('NetworkPolicyEyebrow', 'div', 'cu-network-policy-eyebrow', {
  'data-slot': 'network-policy-eyebrow',
})
export const NetworkPolicyTitle = part('NetworkPolicyTitle', 'h2', 'cu-network-policy-title', {
  'data-slot': 'network-policy-title',
})
export const NetworkPolicyDescription = part(
  'NetworkPolicyDescription',
  'p',
  'cu-network-policy-description',
  { 'data-slot': 'network-policy-description' },
)
export const NetworkPolicyGrid = part('NetworkPolicyGrid', 'div', 'cu-network-policy-grid', {
  'data-slot': 'network-policy-grid',
})
export const NetworkPolicyFeatures = part('NetworkPolicyFeatures', 'ul', 'cu-network-policy-features', {
  'data-slot': 'network-policy-features',
})
export const NetworkPolicyFeatureItem = part(
  'NetworkPolicyFeatureItem',
  'li',
  'cu-network-policy-feature-item',
  { 'data-slot': 'network-policy-feature-item' },
)
export const NetworkPolicyFeatureIcon = part(
  'NetworkPolicyFeatureIcon',
  'span',
  'cu-network-policy-feature-icon',
  { 'data-slot': 'network-policy-feature-icon' },
)
export const NetworkPolicyFeatureText = part(
  'NetworkPolicyFeatureText',
  'div',
  'cu-network-policy-feature-text',
  { 'data-slot': 'network-policy-feature-text' },
)
export const NetworkPolicyFeatureTitle = part(
  'NetworkPolicyFeatureTitle',
  'strong',
  'cu-network-policy-feature-title',
  { 'data-slot': 'network-policy-feature-title' },
)
export const NetworkPolicyFeatureDescription = part(
  'NetworkPolicyFeatureDescription',
  'span',
  'cu-network-policy-feature-description',
  { 'data-slot': 'network-policy-feature-description' },
)
export const NetworkPolicyCode = part('NetworkPolicyCode', 'pre', 'cu-network-policy-code', {
  'data-slot': 'network-policy-code',
})
export const NetworkPolicyCodeLine = part(
  'NetworkPolicyCodeLine',
  'div',
  'cu-network-policy-code-line',
  { 'data-slot': 'network-policy-code-line' },
)
export const NetworkPolicyKeyword = part('NetworkPolicyKeyword', 'span', 'cu-network-policy-keyword', {
  'data-slot': 'network-policy-keyword',
})
export const NetworkPolicyMethod = part('NetworkPolicyMethod', 'span', 'cu-network-policy-method', {
  'data-slot': 'network-policy-method',
})
export const NetworkPolicyString = part('NetworkPolicyString', 'span', 'cu-network-policy-string', {
  'data-slot': 'network-policy-string',
})
export const NetworkPolicyComment = part('NetworkPolicyComment', 'span', 'cu-network-policy-comment', {
  'data-slot': 'network-policy-comment',
})
export const NetworkPolicyCodeBlock = defineComponent(
  (p: { codeToCopy?: string }, { slots }) =>
    () => (
      <div class="cu-network-policy-code-block" data-slot="network-policy-code-block">
        {p.codeToCopy && (
          <CopyButton value={p.codeToCopy} tooltip="Copy code snippet" resetDelay={1800} />
        )}
        {slots.default?.() ?? <NetworkPolicyCode>{p.codeToCopy}</NetworkPolicyCode>}
      </div>
    ),
  {
    name: 'NetworkPolicyCodeBlock',
    slots: Object as SlotsType<{ default?: Slot }>,
    props: ['codeToCopy'],
  },
)
