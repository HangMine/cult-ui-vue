<script setup lang="ts">
import { items, t, type Entry } from './catalog'
import AgentDocument from './AgentDocument.vue'
import McpGuide from './McpGuide.vue'

defineProps<{ item?: Entry }>()
</script>

<template>
  <section class="lab-docs">
    <p>
      {{
        t(
          '把组件文档复制给编程助手，或下载到项目里使用。复制和下载都在本地完成。',
          'Copy the docs into a coding assistant or save them in your project. Only you choose where to share them.',
        )
      }}
    </p>
    <h3>{{ t('组件索引', 'Component index') }}</h3>
    <p>
      {{
        t(
          '按分类列出 ' + items.length + ' 个 Vue 示例和各自的 Markdown 链接。',
          'Browse ' + items.length + ' Vue examples by category, with links to their Markdown files.',
        )
      }}
    </p>
    <AgentDocument />
    <h3>{{ item?.title ?? t('单页示例 · LightBoard', 'Sample page · LightBoard') }}</h3>
    <p>
      {{
        t(
          '包含依赖、安装方式、API、示例代码和主要源码。每个组件页都可以直接复制。',
          'Includes dependencies, installation, API details, an example and source code. Copy Markdown on any component page.',
        )
      }}
    </p>
    <AgentDocument :id="item?.id ?? 'lightboard'" />
    <McpGuide class="lab-doc-mcp" :id="item?.id" />
  </section>
</template>
<style scoped>
.lab-doc-mcp {
  border-top: 1px solid var(--line);
  margin-top: 22px;
  padding-top: 18px;
}
</style>
