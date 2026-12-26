var e=`<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { Primitive as Base } from 'reka-ui'
import { withNativeAttrs } from '../shared/native-attrs'
const Primitive = withNativeAttrs('a', Base)
import type { Component } from 'vue'
withDefaults(
  defineProps<{
    asChild?: boolean
    label?: string
    href?: string
    icon?: Component
    variantColor?: 'primary' | 'secondary' | 'dither' | 'toggleOff'
    animationSpeed?: 'slow' | 'normal' | 'fast'
    size?: 'sm' | 'md' | 'lg'
  }>(),
  { variantColor: 'primary', animationSpeed: 'normal', size: 'md' },
)
const emit = defineEmits<{ click: [event: MouseEvent] }>()
<\/script>
<template>
  <Primitive
    @click="emit('click', $event)"
    :as="href ? 'a' : 'button'"
    :as-child="asChild"
    :type="href || asChild ? undefined : 'button'"
    :href="href"
    class="cu-organic-btn"
    :data-size="size"
    :data-speed="animationSpeed"
    :data-color="variantColor"
  >
    <slot v-if="asChild" />
    <template v-else>
      <span class="cu-organic-base"
        ><slot>{{ label }}</slot></span
      >
      <svg class="cu-organic-end" aria-hidden="true" viewBox="0 0 18 40">
        <path
          d="M10.899 0H0V40H2C4.40603 40 6.55968 38.5075 7.4045 36.2547L17.4533 9.45786C19.1694 4.88161 15.7864 0 10.899 0Z"
        />
      </svg>
      <span class="cu-organic-arrow">
        <svg class="cu-organic-start" aria-hidden="true" viewBox="0 0 18 40">
          <path
            d="M7.101 40H18V0H16C13.594 0 11.4403 1.49249 10.5955 3.74532L0.546698 30.5421C-1.1694 35.1184 2.21356 40 7.101 40Z"
          />
        </svg>
        <span
          ><slot name="icon"><component :is="icon || ArrowUpRight" size="1.12em" /></slot
        ></span>
      </span>
    </template>
  </Primitive>
</template>
`;export{e as default};