<script setup lang="ts">
import { ref } from 'vue'
import { english, t } from './catalog'
import { publicSite } from './distribution'
import { registryConfig } from './usage'
import { agentPrompt, clients, mcpConfig } from './mcp'
import AgentDocument from './AgentDocument.vue'
import CodeSnippet from './CodeSnippet.vue'

withDefaults(defineProps<{ id?: string }>(), { id: 'lightboard' })
const selected = ref<(typeof clients)[number]>(clients[0])
const windows = ref(false)
</script>

<template>
  <section v-if="publicSite" class="lab-mcp">
    <h3>{{ t('用 AI 助手安装', 'Install with an AI assistant') }}</h3>
    <p>
      {{
        t(
          '先初始化 shadcn-vue。把下面的注册表合并到项目的 components.json，保留已有配置。',
          'Initialize shadcn-vue first. Merge this registry into components.json without replacing existing settings.',
        )
      }}
    </p>
    <CodeSnippet
      :value="registryConfig(publicSite)"
      :label="t('复制注册表配置', 'Copy registry config')"
    />
    <div class="lab-switch" role="group" :aria-label="t('选择 AI 客户端', 'Choose AI client')">
      <button
        v-for="client in clients"
        :key="client.file"
        type="button"
        :aria-pressed="selected.name === client.name"
        @click="selected = client"
      >
        {{ client.name }}
      </button>
    </div>
    <p>
      {{ t('合并到项目中的', 'Merge into') }} <code>{{ selected.file }}</code>
    </p>
    <CodeSnippet
      :value="mcpConfig(selected.name, windows)"
      :label="t('复制 MCP 配置', 'Copy MCP config')"
    />
    <label class="lab-check"
      ><input type="checkbox" v-model="windows" />
      {{ t('Windows 无法启动 npx 时，改用 cmd', 'Use cmd if npx fails to launch on Windows') }}</label
    >
    <p>
      {{
        t(
          '在已信任的项目中启用 MCP，重启客户端后试试这段提示词。',
          'Enable MCP in the trusted project, restart your client, then try this prompt.',
        )
      }}
    </p>
    <CodeSnippet :value="agentPrompt(id, english)" :label="t('复制提示词', 'Copy prompt')" />
    <p>
      {{
        t(
          'MCP 可搜索、查看和生成安装建议。若建议不完整，请以安装面板里的 npx 命令为准。',
          'MCP can search, inspect and suggest commands. If a suggestion is incomplete, use the npx command in Install.',
        )
      }}
    </p>
    <AgentDocument guide />
  </section>
</template>
<style scoped>
.lab-mcp {
  display: grid;
  gap: 12px;
  grid-template-columns: minmax(0, 1fr);
  font-size: 13px;
}
.lab-mcp h3 {
  font-size: 16px;
  color: var(--ink);
  font-weight: 600;
  margin: 0;
}
.lab-mcp p {
  color: var(--lab-muted);
  margin: 0;
  line-height: 1.6;
}
.lab-mcp p code {
  color: var(--ink);
  overflow-wrap: anywhere;
}
</style>
