# Halo Input · Cult UI Vue

对比单行邮箱输入框和多行文本框，通过插槽添加前置图标。

Cult UI 的独立 Vue 3 移植版。示例使用 TypeScript，组件可按需导入。原项目使用 React。

[在线示例](https://hangmine.github.io/cult-ui-vue/zh/components/halo-input/) · [源码 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-input.json) · [含示例的 JSON](https://hangmine.github.io/cult-ui-vue/r/halo-input-demo.json)

## 安装与依赖

在已初始化 shadcn-vue 的项目中运行。组件入口自动引入样式。

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-input.json
```

`src/cult-ui/items/halo-input.ts`

Vite · `src/App.vue`

```ts
import { HaloInput } from './cult-ui/items/halo-input'
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloInput } from '~~/src/cult-ui/items/halo-input'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-input`

### 组件包

把 [cult-ui-vue-0.2.0.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.0.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.0.tgz
```

```ts
import { HaloInput } from 'cult-ui-vue/halo-input'
import 'cult-ui-vue/styles/halo-input.css'
```

### 含示例的源码

`Vue ^3.5.22` · `@lucide/vue@^1.96.0`

```sh
npx shadcn-vue@2.9.0 add https://hangmine.github.io/cult-ui-vue/r/halo-input-demo.json
```

也可以将示例 JSON 下载到工程根目录后执行以下命令。

```sh
npx shadcn-vue@2.9.0 add ./halo-input-demo.json
```

`src/cult-ui/examples/halo-input.vue`

## API

### `HaloInput`
- `invalid?: boolean`
- `translucent?: boolean`
- `modelValue?: string | number`
- `value?: string | number`
- `defaultValue?: string | number`
- `shellClassName?: string`
- `innerRowClassName?: string`
- `innerClassName?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `#leading`
- `#leadingSlot`
- `#trailing`
- `#trailingSlot`

### `HaloTextarea`
- `invalid?: boolean`
- `translucent?: boolean`
- `modelValue?: string | number`
- `value?: string | number`
- `defaultValue?: string | number`
- `shellClassName?: string`
- `innerRowClassName?: string`
- `innerClassName?: string`
- `@update:modelValue (...args: any[]) => void`
- `@update:value (...args: any[]) => void`
- `#leading`
- `#leadingSlot`
- `#trailing`
- `#trailingSlot`

## 示例代码

下方示例使用组件包。通过 CLI 安装的示例已改为相对导入。

```vue
<script setup lang="ts">
import { HaloInput, HaloTextarea } from 'cult-ui-vue'
import { Mail } from '@lucide/vue'
</script>
<template>
  <div style="display: grid; gap: 12px; width: min(280px, 100%)">
    <HaloInput aria-label="Email" placeholder="Your email"
      ><template #leading><Mail :size="16" /></template
    ></HaloInput>
    <HaloTextarea aria-label="Notes" placeholder="Leave a note…" :rows="3" />
  </div>
</template>
```

## 组件源码 · `halo-input.ts`

以下为主要实现文件。相对导入的模块和配套样式可从上方源码 JSON 获取。

```ts
import { withNativeAttrs } from '../shared/native-attrs'
import { type Slot, type SlotsType, defineComponent, h, mergeProps, ref } from 'vue'
import { useControllable } from '../shared/model'
function control<Tag extends 'input' | 'textarea'>(name: string, tag: Tag) {
  return withNativeAttrs(
    tag,
    defineComponent({
      name,
      slots: Object as SlotsType<{
        leading?: Slot
        leadingSlot?: Slot
        trailing?: Slot
        trailingSlot?: Slot
      }>,
      inheritAttrs: false,
      props: {
        modelValue: [String, Number],
        value: [String, Number],
        defaultValue: [String, Number],
        invalid: Boolean,
        translucent: { type: Boolean, default: true },
        shellClassName: String,
        innerRowClassName: String,
        innerClassName: String,
      },
      emits: ['update:modelValue', 'update:value'],
      setup(p, { slots, expose, emit, attrs }) {
        const el = ref<HTMLInputElement | HTMLTextAreaElement>()
        const current = useControllable(
          () => p.modelValue ?? p.value,
          p.defaultValue ?? '',
          (v) => {
            emit('update:modelValue', v)
            emit('update:value', v)
          },
        )
        expose({
          el,
          focus: () => el.value?.focus(),
          select: () => el.value?.select(),
          blur: () => el.value?.blur(),
        })
        return () =>
          h(
            'div',
            {
              class: ['cu-halo', 'cu-input-wrap', p.shellClassName],
              'data-solid': !p.translucent,
              'data-invalid': p.invalid || attrs['aria-invalid'] === 'true',
            },
            [
              h('div', { class: ['cu-input-row', p.innerRowClassName, p.innerClassName] }, [
                slots.leading?.() ?? slots.leadingSlot?.(),
                h(
                  tag,
                  mergeProps(
                    {
                      class: 'cu-input',
                      ref: el,
                      'aria-invalid': p.invalid || undefined,
                      value: current.value,
                      onInput: (e: Event) => {
                        const input = e.target as HTMLInputElement
                        if (!(e as InputEvent).isComposing) current.value = input.value
                      },
                      onCompositionend: (e: CompositionEvent) => {
                        const value = (e.target as HTMLInputElement).value
                        if (current.value !== value) current.value = value
                      },
                    },
                    attrs,
                  ),
                ),
                slots.trailing?.() ?? slots.trailingSlot?.(),
              ]),
            ],
          )
      },
    }),
  )
}
export const HaloInput = control('HaloInput', 'input')
export const HaloTextarea = control('HaloTextarea', 'textarea')
```

MIT · [开源声明](https://hangmine.github.io/cult-ui-vue/credits.txt) · [Cult UI](https://github.com/nolly-studio/cult-ui)
