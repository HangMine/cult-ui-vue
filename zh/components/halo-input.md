# Halo Input · Cult UI Vue

对比单行邮箱输入框和多行文本框，通过插槽添加前置图标。

只需要组件时安装 halo-input.json。想在项目里运行画廊里的 Vue 示例，请选择「包含交互示例」（halo-input-demo.json），一起安装示例和所需依赖。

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

```vue
<script setup lang="ts">
import { HaloInput } from './cult-ui/items/halo-input'
</script>

<template>
  <HaloInput aria-label="Email" placeholder="Your email" />
</template>
```

Nuxt 4 · `app/app.vue`

```ts
import { HaloInput } from '~~/src/cult-ui/items/halo-input'
```

[命名空间与 MCP 指南](https://hangmine.github.io/cult-ui-vue/zh/mcp.md) · `npx shadcn-vue@2.9.0 add @cult-ui-vue/halo-input`

### 组件包

把 [cult-ui-vue-0.2.3.tgz](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-0.2.3.tgz) 下载到工程根目录后执行以下命令。

```sh
npm install ./cult-ui-vue-0.2.3.tgz
```

```ts
import { HaloInput } from 'cult-ui-vue/halo-input'
import 'cult-ui-vue/styles/halo-input.css'
```

```vue
<script setup lang="ts">
import { HaloInput } from 'cult-ui-vue/halo-input'
import 'cult-ui-vue/styles/halo-input.css'
</script>

<template>
  <HaloInput aria-label="Email" placeholder="Your email" />
</template>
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

Vite · `src/App.vue`

```vue
<script setup lang="ts">
import HaloInputDemo from './cult-ui/examples/halo-input.vue'
</script>

<template>
  <HaloInputDemo />
</template>
```

Nuxt 4 · `app/app.vue`

```vue
<script setup lang="ts">
import HaloInputDemo from '~~/src/cult-ui/examples/halo-input.vue'
</script>

<template>
  <HaloInputDemo />
</template>
```

### 旧版安装后许可证为空？

[下载补齐包](https://hangmine.github.io/cult-ui-vue/cult-ui-vue-notices.zip) (ZIP) · 如果旧版安装后 src/cult-ui 中的说明文件为空，请解压并进入补齐包目录，把下面的路径换成你的项目根目录。使用 Node 24.18 先检查，核对清单后在命令末尾加 --apply。只补齐列出的空文件，保留已有正文和代码。

```sh
node scripts/restore-notices.mjs "/path/to/your/project"
```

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

安装含示例的源码后，可把下方完整示例放进 Vite 的 src/App.vue 自行修改。

```vue
<script setup lang="ts">
import { HaloInput, HaloTextarea } from './cult-ui/items/halo-input'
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
