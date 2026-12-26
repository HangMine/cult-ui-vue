<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check, FileDown, PackageOpen } from '@lucide/vue'
import { CopyButton } from 'cult-ui-vue/copy-button'
import { t, type Entry } from './catalog'
import {
  archive,
  canDownload,
  distributionUrl,
  download,
  refreshDownloads,
  version,
  vueRange,
} from './distribution'
const props = defineProps<{ item?: Entry }>()
const individual = ref(false)
const example = ref(true)
const failed = ref(false)
void refreshDownloads()
const install = 'npm install ./' + archive
const chosen = computed(() => props.item?.id + (example.value ? '-demo' : '') + '.json')
const command = computed(() => 'npx shadcn-vue@2.9.0 add ./' + chosen.value)
const target = computed(() =>
  example.value
    ? 'src/cult-ui/examples/' + props.item?.id + '.vue'
    : 'src/cult-ui/items/' + props.item?.id + '.ts',
)
function get(event: MouseEvent, name: string) {
  failed.value = false
  download(event, name).catch(() => (failed.value = true))
}
</script>
<template>
  <div class="lab-install">
    <div class="lab-panes" v-if="item">
      <button :aria-pressed="!individual" @click="individual = false">
        <PackageOpen :size="15" />{{ t('安装组件包', 'Package') }}
      </button>
      <button :aria-pressed="individual" @click="individual = true">
        <FileDown :size="15" />{{ t('单个组件源码', 'Source files') }}
      </button>
    </div>
    <div v-if="!canDownload(individual ? 'r/' + chosen : archive)" class="lab-callout" role="status">
      <div>
        <p>
          {{
            t(
              '当前是开发预览。请先构建下载文件，再刷新此列表。',
              'This is a development preview. Build the downloads, then refresh this list.',
            )
          }}
        </p>
        <div class="lab-command"><code>pnpm build</code><CopyButton value="pnpm build" /></div>
        <button class="lab-cta" type="button" @click="refreshDownloads">
          {{ t('刷新列表', 'Refresh downloads') }}
        </button>
      </div>
    </div>
    <template v-else-if="!individual">
      <p>
        {{
          t(
            '将组件包保存到 Vue 项目根目录，执行安装命令。在应用入口引入一次样式。',
            'Save the archive at the root of your Vue project. Install it and import the stylesheet once.',
          )
        }}
      </p>
      <a
        :href="distributionUrl(archive)"
        class="lab-cta"
        :download="archive"
        @click="get($event, archive)"
        ><PackageOpen :size="17" />{{ t('下载组件包', 'Download package')
        }}<span>v{{ version }}</span></a
      >
      <div class="lab-command">
        <code>{{ install }}</code><CopyButton :value="install" />
      </div>
      <div class="lab-command">
        <code>import 'cult-ui-vue/style.css'</code><CopyButton value="import 'cult-ui-vue/style.css'" />
      </div>
      <div class="lab-callout">
        <Check :size="16" />{{ 'Vue ' + vueRange + ' · ESM · ' + t('支持服务端渲染', 'SSR support') }}
      </div>
    </template>
    <template v-else-if="item">
      <p>
        {{
          t(
            '将 JSON 文件放入项目根目录，然后运行下方命令。CLI 会把源码、样式和许可证放到 src/cult-ui，并安装所需依赖。',
            'Save the JSON at your project root. Run this command to add the files, styles and licenses under src/cult-ui and install the dependencies.',
          )
        }}
      </p>
      <label class="lab-include"
        ><input v-model="example" type="checkbox" />{{
          t('包含可运行示例', 'Include a working demo')
        }}</label
      >
      <a
        class="lab-cta"
        :href="distributionUrl('r/' + chosen)"
        :download="chosen"
        @click="get($event, 'r/' + chosen)"
        ><FileDown :size="17" />{{ t('下载源码 JSON', 'Download JSON') }}</a
      >
      <div class="lab-command">
        <code>{{ command }}</code><CopyButton :value="command" />
      </div>
      <div class="lab-target">
        <span>{{ t('入口文件', 'Entry point') }}</span><code>{{ target }}</code>
      </div>
      <p class="lab-jsx">
        {{
          t(
            '若下载项含 .tsx 文件，请启用 Vue JSX 支持。使用组件包可以省去这一步。',
            'Items with .tsx files need Vue JSX support. The compiled package works without a JSX plugin.',
          )
        }}
      </p>
    </template>
    <p role="alert" v-if="failed">
      {{
        t(
          '无法读取内嵌文件，请使用项目目录中的 site 文件夹。',
          'Cannot read the embedded file. Use the site folder in the project.',
        )
      }}
    </p>
  </div>
</template>
<style scoped>
.lab-install {
  grid-template-columns: minmax(0, 1fr);
}
.lab-include {
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
}
.lab-include input {
  width: 17px;
  height: 17px;
  accent-color: var(--accent);
  margin: 0;
}
.lab-target {
  display: grid;
  gap: 4px;
  overflow-wrap: anywhere;
  font-size: 13px;
}
.lab-target code,
.lab-jsx {
  color: var(--lab-muted);
  font-size: 12px;
}
</style>
