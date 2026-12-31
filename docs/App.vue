<script setup lang="ts">
import { isImeKey } from '../src/shared/keyboard'
import { galleryHeading, lightboardLink } from './seo'
import {
  entryFor,
  followPage,
  pageLink,
  readRoute,
  siteRoot,
  switchLanguage,
  updateHead,
} from './navigation'
import {
  computed,
  ref,
  watch,
  watchEffect,
  watchPostEffect,
  onMounted,
  onBeforeUnmount,
  nextTick,
  useTemplateRef,
} from 'vue'
import {
  Search,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
  Languages,
  Bookmark,
  Download,
  SlidersHorizontal,
  PanelLeft,
  Command,
  ArrowRight,
  Shapes,
  ChevronRight,
  CornerDownLeft,
  CodeXml,
  GitBranch,
  Terminal,
} from '@lucide/vue'
import Preview from './Preview.vue'
import { metrics, notice, repositoryClick } from './growth'
import GalleryNav from './GalleryNav.vue'
import GitHubMark from './GitHubMark.vue'
import SiteLogo from './SiteLogo.vue'
import Detail from './Detail.vue'
import Sheet from './Sheet.vue'
import {
  items,
  sorted,
  groupName,
  t,
  dark,
  english,
  favorites,
  toggleFavorite,
  matches,
} from './catalog'
import Install from './Install.vue'
import type { InstallChoice } from './demo'
import AgentDocs from './AgentDocs.vue'
import {
  version,
  canDownload,
  download,
  distributionUrl,
  refreshDownloads,
  repository,
} from './distribution'

void refreshDownloads()
const panel = ref<'menu' | 'search' | 'install' | 'repository' | 'docs' | null>(null)
const installChoice = ref<InstallChoice>()
function openInstall(choice?: InstallChoice) {
  installChoice.value = choice
  panel.value = 'install'
}
const github = !repository || repository.startsWith('https://github.com/')
const query = ref('')
const cursor = ref(0)
const searchBox = useTemplateRef('searchBox')
const route = ref(readRoute(true))
const collapsed = ref(false)
const listTop = useTemplateRef('listTop')
const selection = computed(() => entryFor(route.value))
const analyticsAllowed = ref(metrics?.active() ?? false)
function syncConsent() {
  analyticsAllowed.value = metrics?.active() ?? false
  if (analyticsAllowed.value)
    metrics?.signal.addEventListener(
      'abort',
      () => {
        analyticsAllowed.value = false
      },
      { once: true },
    )
}
// A scripted .click() produces a trusted change event. Cancel the activation
// itself so it cannot opt a visitor in or leave the checkbox out of sync.
function checkIntent(event: MouseEvent) {
  if (!event.isTrusted) event.preventDefault()
}
function setAnalytics(event: Event) {
  if (!(event.target instanceof HTMLInputElement)) return
  if (event.isTrusted) metrics?.consent(event.target.checked)
  syncConsent()
  event.target.checked = analyticsAllowed.value
}
if (metrics) {
  syncConsent()
  watchPostEffect(() => {
    metrics?.view(selection.value?.id ?? 'home', english.value ? 'en' : 'zh')
    analyticsAllowed.value = metrics?.active() ?? false
  })
}
const selectedGroup = computed(() =>
  route.value.startsWith('group/') ? route.value.slice(6) : (selection.value?.group ?? ''),
)
const saved = computed(() => route.value === 'saved')
const list = computed(() =>
  saved.value
    ? sorted.value.filter((i) => favorites.value.includes(i.id))
    : selectedGroup.value
      ? items.filter((i) => i.group === selectedGroup.value)
      : sorted.value,
)
const results = computed(() => sorted.value.filter((i) => matches(i, query.value.trim())))
const heading = computed(() => galleryHeading(english.value))
const navTitle = computed(() =>
  selection.value
    ? selection.value.title
    : saved.value
      ? t('我的收藏', 'Saved')
      : selectedGroup.value
        ? groupName(selectedGroup.value)
        : t('全部组件', 'All components'),
)
function openPage(id: string) {
  const { href } = pageLink(id)
  if (siteRoot) {
    if (location.pathname + location.hash !== href) history.pushState(null, '', href)
    navigate()
  } else location.hash = href
}
function navigate() {
  route.value = readRoute()
  panel.value = null
  nextTick(() => {
    window.scrollTo(0, 0)
    listTop.value?.focus({ preventScroll: true })
  })
}
function toggleLanguage() {
  switchLanguage(selection.value?.id)
  panel.value = null
}
function toggleTheme() {
  dark.value = !dark.value
  panel.value = null
}
function openSearch() {
  query.value = ''
  cursor.value = 0
  panel.value = 'search'
  nextTick(() => searchBox.value?.focus())
}
watch(query, () => {
  cursor.value = 0
})
function move(step: number) {
  if (!results.value.length) return
  cursor.value = (cursor.value + step + results.value.length) % results.value.length
  nextTick(() =>
    document.getElementById('lab-result-' + cursor.value)?.scrollIntoView({ block: 'nearest' }),
  )
}
function chooseAt(i: number) {
  cursor.value = i
  choose()
}
function choose() {
  const match = results.value[cursor.value]
  if (match) {
    openPage(match.id)
    panel.value = null
  }
}
function searchKey(e: KeyboardEvent) {
  if (isImeKey(e) || e.defaultPrevented) return
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault()
    move(e.key === 'ArrowUp' ? -1 : 1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    choose()
  }
}
function keys(e: KeyboardEvent) {
  if (isImeKey(e) || e.defaultPrevented) return
  if (panel.value || document.querySelector('dialog[open]')) return
  if (
    ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') ||
    (e.key === '/' && !(e.target as Element)?.closest('input,button,textarea,[contenteditable]'))
  ) {
    e.preventDefault()
    openSearch()
  }
}
onMounted(() => {
  window.addEventListener('hashchange', navigate)
  if (siteRoot) window.addEventListener('popstate', navigate)
  window.addEventListener('keydown', keys)
})
onBeforeUnmount(() => {
  window.removeEventListener('hashchange', navigate)
  window.removeEventListener('popstate', navigate)
  window.removeEventListener('keydown', keys)
})
watchEffect(() => {
  const html = document.documentElement
  html.classList.toggle('dark', dark.value)
  updateHead(
    selection.value,
    !selection.value && (saved.value || selectedGroup.value) ? navTitle.value : undefined,
  )
})
</script>
<template>
  <div class="lab" :data-collapsed="collapsed" @click="followPage($event, openPage)">
    <a class="lab-skip" href="#content" @click.prevent="listTop?.focus()">{{
      t('跳至内容', 'Skip to content')
    }}</a>
    <header class="lab-header">
      <button
        class="lab-icon lab-mobile"
        aria-haspopup="dialog"
        :aria-label="t('菜单', 'Menu')"
        @click="panel = 'menu'"
      >
        <Menu />
      </button>
      <a v-bind="pageLink()" class="lab-brand"><SiteLogo />Cult UI <span>Vue</span></a>
      <span class="lab-version">v{{ version }}</span>
      <button class="lab-search" @click="openSearch" aria-keyshortcuts="Meta+K Control+K /">
        <Search :size="16" /><span>{{ t('搜索组件', 'Search components') }}</span
        ><kbd aria-hidden="true"><Command :size="12" /> K</kbd>
      </button>
      <div class="lab-actions">
        <button
          class="lab-icon lab-desktop"
          @click="toggleLanguage"
          :aria-label="t('切换至英文', 'Switch to Chinese')"
          :title="t('English', '简体中文')"
        >
          <Languages />
        </button>
        <button
          class="lab-icon lab-desktop"
          :class="{ 'lab-detail-theme': selection }"
          @click="toggleTheme"
          :aria-label="t('切换主题', 'Toggle theme')"
          :title="t('切换主题', 'Toggle theme')"
        >
          <Sun v-if="dark" /><Moon v-else />
        </button>
        <a
          v-if="repository && !selection"
          :href="repository"
          @click="repositoryClick($event, 'home')"
          @auxclick.middle="repositoryClick($event, 'home')"
          target="_blank"
          rel="noreferrer"
          :title="t('Vue 项目仓库', 'Vue project repository')"
          class="lab-icon lab-desktop"
          :aria-label="t('Vue 项目仓库', 'Vue project repository')"
        >
          <GitHubMark v-if="github" /><GitBranch v-else />
        </a>
        <a
          v-else-if="!repository"
          v-bind="pageLink('lightboard')"
          class="lab-icon lab-desktop"
          :aria-label="t('打开 LightBoard 示例和源码', 'Open the LightBoard demo and source')"
          :title="t('LightBoard 示例和源码', 'LightBoard demo and source')"
        >
          <CodeXml />
        </a>
        <button
          v-if="!selection || !repository"
          class="lab-cta"
          :aria-label="t('安装', 'Install')"
          @click="openInstall()"
        >
          <Download class="lab-download" :size="17" />
          <span>{{ t('安装', 'Install') }}</span><ArrowUpRight :size="14" />
        </button>
        <a
          v-if="repository"
          class="lab-mobile lab-repository"
          :class="{ 'lab-detail-repository': selection }"
          :href="repository"
          @click="repositoryClick($event, selection?.id ?? 'home')"
          @auxclick.middle="repositoryClick($event, selection?.id ?? 'home')"
          target="_blank"
          rel="noreferrer"
          :title="t('Vue 项目仓库', 'Vue project repository')"
        >
          <GitHubMark v-if="github" /><GitBranch v-else :size="16" />
          {{ github ? 'GitHub' : t('仓库', 'Repo') }}
        </a>
        <button
          v-else
          class="lab-mobile lab-repository"
          aria-haspopup="dialog"
          @click="panel = 'repository'"
        >
          <GitHubMark />GitHub
        </button>
      </div>
    </header>
    <div class="lab-shell">
      <aside v-if="!collapsed" class="lab-aside lab-desktop">
        <div class="lab-aside-heading">
          <span>{{ t('组件库', 'Library') }}</span><button
            class="lab-icon"
            :aria-label="t('收起侧栏', 'Hide sidebar')"
            @click="collapsed = true"
          >
            <PanelLeft />
          </button>
        </div>
        <GalleryNav
          :selected-group="selectedGroup"
          :selected-id="selection?.id"
          :saved="saved"
          @docs="panel = 'docs'"
        />
        <a class="lab-credit" href="https://www.cult-ui.com/docs" target="_blank" rel="noreferrer"
          ><Shapes />{{ t('原版 Cult UI', 'Original Cult UI') }}<ArrowUpRight
        /></a>
      </aside>
      <main ref="listTop" id="content" tabindex="-1" class="lab-main">
        <button
          v-if="collapsed"
          :aria-label="t('展开侧栏', 'Show sidebar')"
          @click="collapsed = false"
          class="lab-icon lab-open-aside lab-desktop"
        >
          <PanelLeft />
        </button>
        <Detail v-if="selection" :key="selection.id" :item="selection" @install="openInstall" />
        <template v-else>
          <div class="lab-title-row">
            <div>
              <div class="lab-kicker">
                <i />{{ t('独立 Vue 3 移植 · TypeScript', 'Independent Vue 3 port · TypeScript') }}
              </div>
              <h1 v-if="!selectedGroup && !saved" class="lab-gallery-heading">
                {{ heading[0] }}<span>{{ heading[1] }}</span
                ><b aria-hidden="true">.</b>
              </h1>
              <h1 v-else>{{ navTitle }}<b>.</b></h1>
              <p v-if="saved">{{ t('收藏保存在这台设备上。', 'Bookmarks stay on this device.') }}</p>
              <p v-else>
                <span class="lab-desktop">{{
                  t(
                    '在线试用组件，通过 shadcn-vue 安装，或直接下载 TypeScript 源码。',
                    'Try a Vue demo, install with shadcn-vue or download the TypeScript source.',
                  )
                }}</span>
                <span class="lab-mobile">{{
                  t(
                    '在线试用，用 shadcn-vue 安装或下载源码。',
                    'Try a demo, install with shadcn-vue or get the source.',
                  )
                }}</span>
              </p>
            </div>
            <div class="lab-dot-art" aria-hidden="true"><SiteLogo /></div>
          </div>
          <div class="lab-strip">
            <span
              ><b>{{ navTitle }}</b
              ><small>{{ list.length }}</small></span
            >
            <a v-if="saved || selectedGroup" v-bind="pageLink()"
              >{{ t('查看全部', 'View all') }}<ArrowRight :size="14"
            /></a>
            <template v-else>
              <button class="lab-desktop" @click="openSearch">
                <Search :size="15" />{{ t('快速查找', 'Quick find') }}<kbd>/</kbd>
              </button>
              <button class="lab-mobile lab-categories" aria-haspopup="dialog" @click="panel = 'menu'">
                <SlidersHorizontal :size="15" />{{ t('分类', 'Categories') }}
              </button>
            </template>
          </div>
          <div class="lab-grid">
            <article v-for="(item, index) in list" :key="item.id" class="lab-tile">
              <Preview :item="item" compact :immediate="index < 3" />
              <a v-bind="pageLink(item.id)" class="lab-tile-link">
                <div class="lab-tile-info">
                  <div>
                    <h2>{{ item.title }}</h2>
                    <span v-if="item.id === 'lightboard'" class="lab-try-board">{{
                      lightboardLink(english)
                    }}</span>
                    <span v-else>{{ english ? groupName(item.group) : item.zh }}</span>
                  </div>
                  <ChevronRight :size="16" />
                </div>
              </a>
              <button
                class="lab-icon lab-save"
                :data-saved="favorites.includes(item.id)"
                :aria-label="t('收藏 ', 'Save ') + item.title"
                :aria-pressed="favorites.includes(item.id)"
                @click="toggleFavorite(item.id)"
              >
                <Bookmark :fill="favorites.includes(item.id) ? 'currentColor' : 'none'" />
              </button>
            </article>
          </div>
          <div class="lab-empty" v-if="!list.length">
            <Bookmark :size="31" />
            <p>
              {{
                t(
                  '点组件卡片上的书签，把它收藏到这里。',
                  'Use the bookmark on a component to save it here.',
                )
              }}
            </p>
            <a v-bind="pageLink()">{{ t('去浏览', 'Browse library') }}</a>
          </div>
        </template>
        <label v-if="notice" class="lab-measurement">
          <input
            type="checkbox"
            autocomplete="off"
            :checked="analyticsAllowed"
            @click="checkIntent"
            @change="setAnalytics"
          />
          <span>{{ t(notice.zh, notice.en) }}</span>
        </label>
        <footer class="lab-footer">
          <a
            v-if="canDownload('credits.txt')"
            :href="distributionUrl('credits.txt')"
            download="credits.txt"
            @click="download($event, 'credits.txt')"
            >Cult UI Vue · MIT · {{ t('开源声明', 'Credits') }}</a
          >
          <span v-else>Cult UI Vue · MIT</span>
          <a
            v-if="repository"
            :href="repository"
            target="_blank"
            rel="noreferrer"
            @click="repositoryClick($event, selection?.id ?? 'home')"
            @auxclick.middle="repositoryClick($event, selection?.id ?? 'home')"
            >{{ t('Vue 项目仓库', 'Vue repository') }} <ArrowUpRight :size="13"
          /></a>
          <a href="https://github.com/nolly-studio/cult-ui" target="_blank" rel="noreferrer"
            >{{ t('原作 Jordan Gilliam', 'Original by Jordan Gilliam') }} <ArrowUpRight :size="13"
          /></a>
        </footer>
      </main>
    </div>
    <Sheet v-if="panel === 'menu'" :title="t('组件库', 'Library')" drawer @close="panel = null">
      <div class="lab-preferences">
        <button
          :aria-label="t('切换至英文 · English', 'Switch to Chinese · 简体中文')"
          @click="toggleLanguage"
        >
          <Languages :size="17" />{{ t('English', '简体中文') }}
        </button>
        <button @click="toggleTheme">
          <Sun v-if="dark" :size="17" /><Moon v-else :size="17" />
          <span class="cu-sr-only">{{ t('切换主题', 'Toggle theme') }} · </span>
          {{ dark ? t('浅色模式', 'Light mode') : t('深色模式', 'Dark mode') }}
        </button>
      </div>
      <GalleryNav
        :selected-group="selectedGroup"
        :selected-id="selection?.id"
        :saved="saved"
        @docs="panel = 'docs'"
        @select="panel = null"
      />
    </Sheet>
    <Sheet v-if="panel === 'docs'" :title="t('AI 文档', 'AI docs')" @close="panel = null">
      <AgentDocs :item="selection" />
    </Sheet>
    <Sheet v-if="panel === 'search'" :title="t('搜索组件', 'Search components')" @close="panel = null">
      <div class="lab-find">
        <Search :size="18" /><input
          ref="searchBox"
          v-model="query"
          role="combobox"
          aria-expanded="true"
          aria-controls="lab-results"
          :aria-activedescendant="results.length ? 'lab-result-' + cursor : undefined"
          :aria-label="t('输入组件名称', 'Component name')"
          :placeholder="t('名称、分类或旧版别名', 'Name, category or previous alias')"
          @keydown="searchKey"
        />
      </div>
      <div class="lab-results" role="listbox" id="lab-results" :aria-label="t('搜索结果', 'Results')">
        <div
          role="option"
          v-for="(entry, i) in results"
          :key="entry.id"
          :id="'lab-result-' + i"
          :aria-selected="cursor === i"
          @pointermove="cursor = i"
          @click="chooseAt(i)"
        >
          <span>{{ entry.title }}</span><small>{{ t(entry.zh, entry.group) }}</small
          ><CornerDownLeft v-if="cursor === i" :size="14" />
        </div>
      </div>
      <p v-if="!results.length" class="lab-none" role="status">
        {{ t('未找到组件，试试更短的关键词。', 'No results. Try a shorter search.') }}
      </p>
    </Sheet>
    <Sheet
      v-if="panel === 'install' || panel === 'repository'"
      :title="
        panel === 'repository'
          ? 'Cult UI Vue · GitHub'
          : t('安装 ', 'Install ') + (selection?.title ?? 'Cult UI Vue')
      "
      @close="panel = null"
    >
      <template v-if="panel === 'install'" #icon>
        <span class="lab-terminal-mark"><Terminal aria-hidden="true" :size="21" /></span>
      </template>
      <template v-if="panel === 'install'" #subtitle>
        <small>Vue 3.5 · TypeScript</small>
      </template>
      <p v-if="panel === 'repository'" class="lab-callout">
        {{ t('本地预览，尚未配置公开仓库。', 'Local preview. No public repository is configured.') }}
      </p>
      <Install :item="selection" :initial="installChoice" />
    </Sheet>
  </div>
</template>
