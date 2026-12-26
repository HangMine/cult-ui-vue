/** Check the actual directory indexes before shipping a static gallery. */
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { publicRoot } from '../docs/seo.ts'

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
      const sources = [...head.matchAll(/(?:href|src)="([^"]*assets\/[^"]+)"/g)]
      assert(sources.length >= 2 && sources.every(([, url]) => existsSync(local(url))), file)
      assert.equal(head.includes('rel="canonical"'), Boolean(root), file)
      assert.equal(head.includes('hreflang='), Boolean(root), file)
      assert.equal(head.includes('property="og:image"'), Boolean(root), file)
      if (root) {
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
      assert.equal(decoded, read('examples/' + item.id + '.vue').trimEnd(), file)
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
  console.log('Validated', paths.size, 'static gallery pages and their local files')
  return paths.size
}
