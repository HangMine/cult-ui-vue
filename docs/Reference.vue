<script lang="ts">
import raw from '../catalog/reference.json?raw'
interface API {
  props: [string, string, boolean][]
  events: [string, string][]
  slots: string[]
  slotProps?: Record<string, string[]>
}
const reference: Record<string, Record<string, API>> = JSON.parse(raw)
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown } from '@lucide/vue'
import { t, type Entry } from './catalog'
const props = defineProps<{ item: Entry }>()
const entries = reference[props.item.id] ?? {}
const names = Object.keys(entries)
const selected = ref(names[0])
const active = computed(() => entries[selected.value])
function signature(code: string) {
  return code.replace(/ => any$/, ' => void').replace('(...args: any[]) => void', '(…)')
}
</script>
<template>
  <details v-if="active" class="lab-reference">
    <summary>
      <span
        >API <small>{{ t('属性、事件与插槽', 'Props, events and slots') }}</small></span
      >
      <ChevronDown :size="17" />
    </summary>
    <div class="lab-ref-content">
      <label v-if="names.length > 1" class="lab-picker"
        >{{ t('组件', 'Component') }}
        <select v-model="selected">
          <option v-for="name of names" :key="name">{{ name }}</option>
        </select>
      </label>
      <code v-else class="lab-ref-id">{{ selected }}</code>
      <template v-if="active.props.length">
        <h3>{{ t('属性', 'Props') }}</h3>
        <dl>
          <div v-for="[name, type, required] in active.props" :key="name">
            <dt>
              <code>{{ name }}</code><small v-if="required">{{ t('必填', 'required') }}</small>
            </dt>
            <dd>
              <code>{{ type }}</code>
            </dd>
          </div>
        </dl>
      </template>
      <template v-if="active.events.length">
        <h3>{{ t('事件', 'Events') }}</h3>
        <dl>
          <div v-for="[name, type] in active.events" :key="name">
            <dt>
              <code>@{{ name }}</code>
            </dt>
            <dd>
              <code>{{ signature(type) }}</code>
            </dd>
          </div>
        </dl>
      </template>
      <template v-if="active.slots.length">
        <h3>{{ t('插槽', 'Slots') }}</h3>
        <dl v-if="active.slotProps">
          <div v-for="name in active.slots" :key="name">
            <dt>
              <code>#{{ name }}</code>
            </dt>
            <dd>
              <code v-if="active.slotProps[name]">{{
                '{ ' + active.slotProps[name].join(', ') + ' }'
              }}</code>
              <span v-else>—</span>
            </dd>
          </div>
        </dl>
        <div v-else class="lab-meta">
          <code v-for="name in active.slots" :key="name">#{{ name }}</code>
        </div>
      </template>
      <p>
        {{
          t(
            '来自组件包的 TypeScript 声明。原生 HTML 属性和未声明类型的插槽请参考源码。',
            'Generated from the package declarations. See the source for forwarded HTML attributes and untyped slots.',
          )
        }}
      </p>
    </div>
  </details>
</template>
<style scoped>
.lab-reference {
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  margin-top: 17px;
  overflow: hidden;
}
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  list-style: none;
  cursor: pointer;
  padding: 15px 17px;
  font-size: 15px;
  font-weight: 600;
}
summary::-webkit-details-marker {
  display: none;
}
summary:focus-visible {
  outline: 2px solid var(--lab-accent);
  outline-offset: -3px;
  border-radius: 13px;
}
summary:hover {
  background: var(--tray);
}
summary small,
.lab-ref-content p {
  font-size: 12px;
  font-weight: 400;
  color: var(--lab-muted);
}
summary small {
  margin-inline-start: 6px;
}
[open] summary svg {
  transform: rotate(180deg);
}
.lab-ref-content {
  border-top: 1px solid var(--line);
  padding: 19px;
  overflow-wrap: anywhere;
}
.lab-picker {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}
.lab-picker select {
  min-width: 0;
  flex: 1;
  max-width: 420px;
  border-radius: 9px;
  padding: 7px 10px;
  border: 1px solid var(--line-dark);
  background: var(--tray);
  font-size: 14px;
}
.lab-ref-id {
  color: var(--lab-accent);
  font-size: 14px;
}
h3 {
  font-size: 13px;
  font-weight: 560;
  margin: 22px 0 7px;
}
dl {
  margin: 0;
}
dl > div {
  padding: 9px 0;
  border-top: 1px solid var(--line);
  display: grid;
  grid-template-columns: minmax(185px, 33%) minmax(0, 1fr);
  gap: 6px 12px;
  font-size: 13px;
}
dt {
  display: flex;
  align-items: baseline;
  gap: 6px;
  flex-wrap: wrap;
}
dt small {
  color: var(--lab-accent);
  font-size: 11px;
}
dd {
  color: var(--lab-muted);
  margin: 0;
}
.lab-meta {
  margin-top: 2px;
}
.lab-ref-content p {
  margin-top: 19px;
}
@media (max-width: 670px) {
  dl > div {
    grid-template-columns: minmax(0, 1fr);
  }
  .lab-ref-content {
    padding: 14px;
  }
  .lab-picker select {
    font-size: 16px;
  }
}
</style>
