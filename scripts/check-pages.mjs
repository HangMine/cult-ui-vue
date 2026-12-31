/** Check the actual directory indexes before shipping a static gallery. */
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { prepareDemo } from '../docs/demo.ts'
import { demoSnippet } from '../docs/starters.ts'
import {
  galleryHeading,
  lightboardHeading,
  lightboardLink,
  lightboardQuestions,
  publicRoot,
} from '../docs/seo.ts'
import {
  jsxConfig,
  jsxInstall,
  noticeKit,
  registryConfig,
  remoteCommand,
  sourceImport,
} from '../docs/usage.ts'
import { integrations } from '../registry/integrations.ts'
import { clients, mcpConfig } from '../docs/mcp.ts'

export function checkPages(homepage) {
  const root = publicRoot(homepage)
  const read = (path) => readFileSync(path, 'utf8')
  const entries = JSON.parse(read('catalog/library.json'))
  const paths = new Set()
  const titles = new Set()
  const descriptions = new Set()
  const card = readFileSync('site/social.png')
  assert(card.equals(readFileSync('docs/images/social.png')), 'Rebuild after changing the social image')
  assert.equal(card.readUInt32BE(16), 1280)
  assert.equal(card.readUInt32BE(20), 640)

  for (const lang of ['en', 'zh-CN']) {
    const prefix = lang === 'en' ? '' : 'zh/'
    const home = read('site/' + prefix + 'index.html')
    const index = read('site/' + prefix + 'llms.txt')
    const en = lang === 'en'
    assert(home.includes('<h1>' + galleryHeading(en).join('') + '</h1>'))
    assert(home.includes('LightBoard · ' + lightboardLink(en) + '</a>'))
    assert(index.includes('font="7segment"') && index.includes(noticeKit))
    if (root) {
      assert(index.includes(root + prefix + 'mcp.md'))
      const guide = read('site/' + prefix + 'mcp.md')
      assert(guide.includes(registryConfig(root)))
      for (const { name, file } of clients)
        assert(guide.includes(file) && guide.includes(mcpConfig(name)))
    }
    const sections = index.match(/^## .+$/gm) ?? []
    assert.equal(sections.length, new Set(entries.map((entry) => entry.group)).size + 1)
    assert.equal(new Set(sections).size, sections.length)
    const links = [...index.matchAll(/^- \[.+?\]\(([^)]+\.md)\): /gm)].map((m) => m[1])
    assert.deepEqual(
      links.sort(),
      entries.map(({ id }) => (root ? root + prefix : '') + 'components/' + id + '.md').sort(),
      'Check the component list in ' + prefix + 'llms.txt',
    )
    for (const item of [undefined, ...entries]) {
      const detail = item ? 'components/' + item.id + '/' : ''
      const path = prefix + detail
      const file = 'site/' + path + 'index.html'
      const html = read(file)
      const head = html.split('</head>')[0]
      assert(head.includes(`<html lang="${lang}"`), file)
      const [title] = head.matchAll(/<title>([^<]+)<\/title>/g)
      const [description] = head.matchAll(/<meta name="description" content="([^"]+)"/g)
      assert(title && description, 'Missing metadata in ' + file)
      assert.equal(head.match(/<title>/g)?.length, 1, file)
      assert.equal(head.match(/name="description"/g)?.length, 1, file)
      assert(head.includes(`property="og:title" content="${title[1]}"`), file)
      assert(head.includes(`property="og:description" content="${description[1]}"`), file)
      assert(
        !titles.has(title[1]) && !descriptions.has(description[1]),
        'Duplicate metadata in ' + file,
      )
      titles.add(title[1])
      descriptions.add(description[1])
      paths.add(path)

      const local = (link) => resolve('site', path, link)
      const indexLink = head.match(/rel="describedby" type="text\/plain" href="([^"]+)"/)?.[1]
      const mdLink = head.match(/rel="alternate" type="text\/markdown" href="([^"]+)"/)?.[1]
      assert(indexLink && mdLink, 'Missing document links in ' + file)
      assert.equal(local(indexLink), resolve('site', prefix, 'llms.txt'), file)
      assert.equal(
        local(mdLink),
        resolve('site', prefix, item ? 'components/' + item.id + '.md' : 'llms.txt'),
        file,
      )
      const sources = [...head.matchAll(/(?:href|src)="([^"]*assets\/[^"]+)"/g)]
      assert(sources.length >= 2 && sources.every(([, url]) => existsSync(local(url))), file)
      assert.equal(head.includes('rel="canonical"'), Boolean(root), file)
      assert.equal(head.includes('hreflang='), Boolean(root), file)
      assert.equal(head.includes('property="og:image"'), Boolean(root), file)
      const graphs = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      assert.equal(graphs.length, root ? 1 : 0, 'Check structured metadata in ' + file)
      if (root) {
        const graph = JSON.parse(graphs[0][1])
        assert.equal(graph['@context'], 'https://schema.org', file)
        assert.equal(graph['@type'], item ? 'WebPage' : 'CollectionPage', file)
        assert.equal(graph.url, root + path, file)
        assert.equal(graph.inLanguage, lang, file)
        if (item) {
          assert.equal(graph.breadcrumb['@type'], 'BreadcrumbList', file)
          assert.deepEqual(
            graph.breadcrumb.itemListElement,
            [
              { '@type': 'ListItem', position: 1, name: 'Cult UI Vue', item: root + prefix },
              { '@type': 'ListItem', position: 2, name: item.title, item: root + path },
            ],
            file,
          )
        } else assert.equal(graph.breadcrumb, undefined, file)
        assert(head.includes(`rel="canonical" href="${root + path}"`), file)
        assert(head.includes(`property="og:url" content="${root + path}"`), file)
        assert(head.includes(`property="og:image" content="${root}social.png"`), file)
        for (const locale of ['en', 'zh-CN', 'x-default']) {
          const link = root + (locale === 'zh-CN' ? 'zh/' : '') + detail
          assert(head.includes(`hreflang="${locale}" href="${link}"`), file)
        }
      }
      if (!item) continue
      const fromHome = (prefix ? '../' : './') + path
      assert(home.includes(`href="${fromHome}"`), 'Unlinked page ' + file)
      const source = html.match(/<pre><code>([\s\S]*?)<\/code><\/pre>/)?.[1]
      const decoded = source
        ?.replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&quot;', '"')
        .replaceAll('&amp;', '&')
      const example = read('examples/' + item.id + '.vue').trimEnd()
      assert.equal(decoded, example, file)
      const markdown = read(local(mdLink))
      assert(markdown.includes(noticeKit) && markdown.includes('scripts/restore-notices.mjs'), file)
      const repair = html.match(/<a href="([^"]+\.zip)">/)?.[1]
      assert(repair && local(repair) === resolve('site', noticeKit), 'Missing notice kit in ' + file)
      assert(markdown.startsWith('# ' + item.title + ' · Cult UI Vue\n'), file)
      assert(markdown.includes(prefix ? item.descriptionZh : item.description), file)
      for (const doc of [html, markdown]) {
        assert(doc.includes(prefix ? '包含交互示例' : 'Include demo'), file)
        if (item.id === 'lightboard') {
          assert(html.includes('<h1>' + lightboardHeading(en) + '</h1>'), file)
          for (const { question } of lightboardQuestions(en)) assert(doc.includes(question), file)
          assert(doc.includes('components.json') && doc.includes(en ? 'hardware' : '硬件'), file)
          assert(doc.includes('7segment') && doc.includes('08:45'), file)
          assert(doc.includes(prefix ? '实时时钟' : 'live clock'), file)
        }
      }
      assert(html.includes(' add ./' + item.id + '-demo.json'), file)
      for (const framework of ['vite', 'nuxt']) {
        const snippet = demoSnippet(item, framework, !prefix)
        assert(markdown.includes(snippet), 'Missing ' + framework + ' example for ' + file)
        assert(html.includes(snippet.split('\n')[1]), 'Missing ' + framework + ' import for ' + file)
      }
      const implementation = read('src/components/' + item.source)
        .replaceAll('\r', '')
        .trimEnd()
      assert(markdown.includes(implementation), 'Missing source for ' + file)
      const demo = JSON.parse(read('site/r/' + item.id + '-demo.json'))
      const prepared = prepareDemo(item, demo)
      for (const text of [html, markdown]) {
        assert.equal(text.includes(jsxInstall), prepared.tsx, 'Incorrect JSX installation in ' + file)
        assert.equal(text.includes(jsxConfig), prepared.tsx, 'Incorrect Vite config in ' + file)
      }
      const full = prepared.code('source', 'vite').trimEnd()
      assert(markdown.includes(full), 'Missing standalone example for ' + file)
      for (const dependency of demo.dependencies)
        assert(markdown.includes('`' + dependency + '`'), 'Missing ' + dependency + ' for ' + file)
      assert(markdown.includes(' add ./' + item.id + '-demo.json'), file)
      if (root) {
        for (const suffix of ['', '-demo'])
          assert(markdown.includes(remoteCommand(item.id + suffix, root)), file)
        assert(markdown.includes(remoteCommand(item.id)), file)
        for (const nuxt of [true, false])
          assert(markdown.includes(sourceImport(item, 'component', nuxt)), file)
        assert.equal(
          markdown.includes(remoteCommand(item.id + '-shadcn', root)),
          Object.hasOwn(integrations, item.id),
        )
      }
      const downloads = [...html.matchAll(/<a href="([^"]+)" download>/g)].map(([, url]) => local(url))
      assert.deepEqual(
        downloads,
        ['', '-demo'].map((suffix) => resolve('site/r', item.id + suffix + '.json')),
        file,
      )
      assert(
        downloads.every((f) => existsSync(f)),
        file,
      )
    }
  }
  assert.equal(
    paths.size,
    readdirSync('site', { recursive: true }).filter((f) => f.endsWith('.html')).length,
  )
  assert.equal(existsSync('site/sitemap.xml'), Boolean(root))
  assert.equal(existsSync('site/robots.txt'), Boolean(root && new URL(root).pathname === '/'))
  if (root) {
    assert.equal(read('site/.nojekyll'), '', 'The Pages branch needs an empty .nojekyll file')
    const urls = [...read('site/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    assert.deepEqual(urls.sort(), [...paths].map((path) => root + path).sort())
    if (existsSync('site/robots.txt'))
      assert(read('site/robots.txt').includes('Sitemap: ' + root + 'sitemap.xml'))
  }
  console.log('Validated', paths.size, 'gallery pages, Markdown documents and local files')
  return paths.size
}
