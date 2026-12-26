var e=`import { defineComponent, h, mergeProps } from 'vue'
import { TabsRoot, TabsList, TabsIndicator, TabsTrigger, TabsContent } from 'reka-ui'
export const HaloTabs = TabsRoot
export const HaloTabsList = defineComponent({
  name: 'HaloTabsList',
  inheritAttrs: false,
  props: { variant: { type: String, default: 'underline' } },
  setup(p, { slots, attrs }) {
    return () =>
      h(TabsList, mergeProps({ class: 'cu-tab-list', 'data-variant': p.variant }, attrs), slots)
  },
})
export const HaloTabsIndicator = defineComponent({
  name: 'HaloTabsIndicator',
  inheritAttrs: false,
  props: { variant: String },
  setup(_, { attrs }) {
    return () => h(TabsIndicator, mergeProps({ class: 'cu-tab-indicator' }, attrs))
  },
})
export const HaloTabsTrigger = defineComponent({
  name: 'HaloTabsTrigger',
  inheritAttrs: false,
  props: { value: { type: [String, Number], required: true } },
  setup(p, { attrs, slots }) {
    return () =>
      h(TabsTrigger, { ...attrs, class: ['cu-tab-trigger', attrs.class], value: p.value }, slots)
  },
})
export const HaloTabsContent = defineComponent({
  name: 'HaloTabsContent',
  inheritAttrs: false,
  props: { value: { type: [String, Number], required: true } },
  setup(p, { attrs, slots }) {
    return () =>
      h(TabsContent, { ...attrs, class: ['cu-tab-content', attrs.class], value: p.value }, slots)
  },
})
`;export{e as default};