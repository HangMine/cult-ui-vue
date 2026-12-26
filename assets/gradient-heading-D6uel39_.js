var e=`<script lang="ts">
export { headingVariants } from '../shared/headings'
<\/script>
<script setup lang="ts">
import { Primitive } from 'reka-ui'
import { headingVariants, type HeadingOptions } from '../shared/headings'
withDefaults(defineProps<HeadingOptions & { as?: string; asChild?: boolean; className?: string }>(), {
  as: 'h3',
})
<\/script>
<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="[headingVariants({ size, weight, variant }), className]"
    ><slot
  /></Primitive>
</template>
`;export{e as default};