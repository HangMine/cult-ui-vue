/** Emit real pages for static hosting. The file:// build keeps its hash router. */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'
import { demoSnippet } from '../docs/starters.ts'
import {
  jsxConfig,
  jsxInstall,
  jsxNote,
  noticeCheck,
  noticeHelp,
  noticeKit,
  sourceCommand,
} from '../docs/usage.ts'
import {
  galleryHeading,
  installChoice,
  lightboardHeading,
  lightboardLink,
  lightboardQuestions,
  pageCopy,
  pagePath,
  pageSchema,
  publicRoot,
} from '../docs/seo.ts'

const text = (path) => readFileSync(path, 'utf8')
const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function head(copy, root, item, en, verification) {
  const id = item?.id ?? ''
  const title = escape(copy.title)
  const summary = escape(copy.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${summary}">`,
    `<link rel="alternate" type="text/markdown" href="${id ? '../' + id + '.md' : 'llms.txt'}">`,
    `<link rel="describedby" type="text/plain" href="${id ? '../../' : ''}llms.txt">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Cult UI Vue">',
    `<meta property="og:locale" content="${en ? 'en_US' : 'zh_CN'}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${summary}">`,
    `<meta name="twitter:card" content="${root ? 'summary_large_image' : 'summary'}">`,
  ]
  if (root) {
    if (!id && en && verification)
      tags.push(`<meta name="google-site-verification" content="${escape(verification)}">`)
    const url = (english) => escape(root + pagePath(id, english))
    tags.push(
      `<link rel="canonical" href="${url(en)}">`,
      `<script type="application/ld+json">${pageSchema(root, item, en, copy)}</script>`,
      `<link rel="alternate" hreflang="en" href="${url(true)}">`,
      `<link rel="alternate" hreflang="zh-CN" href="${url(false)}">`,
      `<link rel="alternate" hreflang="x-default" href="${url(true)}">`,
      `<meta property="og:url" content="${url(en)}">`,
      `<meta property="og:image" content="${escape(root)}social.png">`,
      '<meta property="og:image:width" content="1280">',
      '<meta property="og:image:height" content="640">',
      '<meta property="og:image:alt" content="Cult UI Vue · LightBoard">',
    )
  }
  return tags.join('\n    ')
}

// Useful without JavaScript as well. Vue replaces this content on mount.
function content(entries, item, en, base, copy) {
  const link = (id = '', english = en) => base + pagePath(id, english)
  const other = `<a href="${link(item?.id, !en)}" lang="${en ? 'zh-CN' : 'en'}">${en ? '简体中文' : 'English'}</a>`
  const nav = `<nav><a href="${link()}">Cult UI Vue</a> · ${other} · <a href="${link()}llms.txt">llms.txt</a>${item ? ' · <a href="../' + item.id + '.md">Markdown</a>' : ''}</nav>`
  const board = item?.id === 'lightboard'
  const title = board
    ? lightboardHeading(en)
    : item
      ? item.title + (en ? ' for Vue 3' : ' · ' + item.zh)
      : galleryHeading(en).join('')
  let body = `${nav}<h1>${escape(title)}</h1><p>${escape(copy.description)}</p>`
  if (item) {
    const jsx = item.jsx
      ? `<p>${escape(jsxNote(en))}</p><pre class="jsx"><code>${escape(jsxInstall)}</code></pre>
        <pre class="jsx-config"><code>${escape(jsxConfig)}</code></pre>`
      : ''
    const source = escape(text('examples/' + item.id + '.vue').trimEnd())
    const intro = board
      ? lightboardQuestions(en)
          .map(({ question, answer }) => `<h2>${escape(question)}</h2><p>${escape(answer)}</p>`)
          .join('\n')
      : `<p>${escape(installChoice(item.id, en))}</p>`
    body += `${intro}
      <p><a href="${base}r/${item.id}.json" download>${en ? 'Component source' : '组件源码'}</a>
      · <a href="${base}r/${item.id}-demo.json" download>${en ? 'Source with demo' : '含示例的源码'}</a></p>
      <h2>${en ? 'Quick start' : '快速接入'}</h2>
      <p>${en ? 'Download the source with demo to a project initialized with shadcn-vue. Run this command in the project root.' : '把含示例的源码 JSON 下载到已初始化 shadcn-vue 的项目根目录，执行下方命令。'}</p>
      <pre class="install"><code>${escape(sourceCommand(item.id + '-demo.json'))}</code></pre>
      ${jsx}
      <h3>Vite · src/App.vue</h3><pre class="vite"><code>${escape(demoSnippet(item, 'vite', en))}</code></pre>
      <h3>Nuxt 4 · app/app.vue</h3><pre class="nuxt"><code>${escape(demoSnippet(item, 'nuxt', en))}</code></pre>
      <details><summary>${en ? 'Original example from the gallery repository' : '查看演示站仓库内的原始示例'}</summary><pre><code>${source}</code></pre></details>
      <details><summary>${en ? 'Empty license files after an earlier install?' : '旧版安装后许可证为空？'}</summary>
      <p><a href="${base}${noticeKit}">${en ? 'Download the notice repair kit' : '下载说明文件补齐包'} (ZIP)</a> ${escape(noticeHelp(en))}</p>
      <pre class="notice-check"><code>${escape(noticeCheck)}</code></pre></details>`
  } else {
    body +=
      '<ul>' +
      entries
        .map(
          (entry) =>
            `<li><a href="${link(entry.id)}">${escape(entry.title)}${entry.id === 'lightboard' ? ' · ' + escape(lightboardLink(en)) : ''}</a> · ${escape(en ? entry.group : entry.zh)}</li>`,
        )
        .join('\n') +
      '</ul>'
  }
  return `<main class="lab-readable">${body}</main>`
}

export function writePages({ outDir = 'site', homepage, template, verification }) {
  const root = publicRoot(homepage)
  const entries = JSON.parse(text('catalog/library.json'))
  const pages = []
  assert(template.includes('<div id="app"></div>') && template.includes('<html lang="en">'))
  copyFileSync('docs/images/social.png', join(outDir, 'social.png'))
  for (const item of [undefined, ...entries]) {
    const id = item?.id ?? ''
    assert(!id || /^[a-z0-9-]+$/.test(id), 'Invalid component path: ' + id)
    for (const en of [true, false]) {
      const path = pagePath(id, en)
      const base = '../'.repeat(path.split('/').length - 1) || './'
      const copy = pageCopy(item, en, entries.length)
      const html = template
        .replace('<html lang="en">', `<html lang="${en ? 'en' : 'zh-CN'}" data-gallery-root="${base}">`)
        .replace(/(href|src)="\.\/assets\//g, `$1="${base}assets/`)
        .replace(/<meta\s+name="description"[^>]*>\s*/, '')
        .replace(/<title>[^<]+<\/title>/, () => head(copy, root, item, en, verification))
        .replace(
          '<div id="app"></div>',
          () => `<div id="app">${content(entries, item, en, base, copy)}</div>`,
        )
      mkdirSync(join(outDir, path), { recursive: true })
      writeFileSync(join(outDir, path, 'index.html'), html)
      pages.push(path)
    }
  }
  if (root) {
    // Publish the generated assets and directory indexes as-is on GitHub Pages.
    writeFileSync(join(outDir, '.nojekyll'), '')
    const urls = pages.map((path) => `  <url><loc>${escape(root + path)}</loc></url>`)
    writeFileSync(
      join(outDir, 'sitemap.xml'),
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls.join('\n') +
        '\n</urlset>\n',
    )
    // robots.txt is only authoritative at the host root, never under a project prefix.
    if (new URL(root).pathname === '/') {
      writeFileSync(
        join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\nSitemap: ${root}sitemap.xml\n`,
      )
    }
  }
  return pages
}
