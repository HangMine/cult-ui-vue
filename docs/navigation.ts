import metadata from '../package.json'
import { aliases, english, items, type Entry } from './catalog'
import { documentPath, pageCopy, pagePath, pageSchema, publicRoot } from './seo'

// Resolve once, before the first history change. Project sites can be mounted
// under a subdirectory. Dev and the portable HTML have only one physical page.
const relative = document.documentElement.dataset.galleryRoot
export const siteRoot = relative ? new URL(relative, location.href).pathname : ''
const homepage = siteRoot && publicRoot((metadata as { homepage?: string }).homepage)

export function pageLink(id = '') {
  return {
    href: siteRoot ? siteRoot + pagePath(id, english.value) : '#/' + id,
    'data-gallery-page': id,
  }
}

export function entryFor(route: string) {
  return items.find((item) => item.id === (aliases[route] ?? route) || item.slug === route)
}

export function readRoute(initial = false) {
  let hash = ''
  try {
    hash = decodeURIComponent(location.hash.replace(/^#\/?/, ''))
  } catch {
    // A malformed fragment must not hide a valid component page.
  }
  if (!siteRoot) return hash

  const path = location.pathname.slice(siteRoot.length).replace(/index\.html$/, '')
  // Honor the saved language on a first visit to the root. A language-specific
  // path and history traversal always take precedence over a saved preference.
  if (path || !initial) english.value = !path.startsWith('zh/')
  const filter = hash === 'saved' || hash.startsWith('group/')
  const legacy = hash ? entryFor(hash) : undefined
  const id = path.match(/^(?:zh\/)?components\/([^/]+)\/?$/)?.[1] ?? ''
  const route = filter ? hash : (legacy?.id ?? (location.hash === '#/' ? '' : id))
  // Normalize bookmarks and demo links in place so sharing the new address
  // and using Back both work. Keep transient filters on the gallery index.
  const fragment = legacy || location.hash === '#/' ? '' : location.hash
  const href = pageLink(filter ? '' : route).href + location.search + fragment
  if (href !== location.pathname + location.search + location.hash) {
    history.replaceState(history.state, '', href)
  }
  return route
}

export function switchLanguage(id?: string) {
  english.value = !english.value
  if (siteRoot) {
    history.replaceState(history.state, '', pageLink(id).href + location.search + location.hash)
  }
}

// Only intercept ordinary clicks on gallery navigation. Downloads, example
// links, new tabs and modified clicks keep the browser's native behavior.
export function followPage(event: MouseEvent, open: (id: string) => void) {
  if (
    !siteRoot ||
    event.defaultPrevented ||
    event.button !== 0 ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    !(event.target instanceof Element)
  )
    return
  const link = event.target.closest<HTMLAnchorElement>('a[data-gallery-page]')
  if (!link || link.target || link.hasAttribute('download')) return
  event.preventDefault()
  open(link.dataset.galleryPage!)
}

export function updateHead(item?: Entry, section?: string) {
  const en = english.value
  document.documentElement.lang = en ? 'en' : 'zh-CN'
  const copy = pageCopy(item, en, items.length)
  const { title, description } = copy
  document.title = section ? section + ' · Cult UI Vue' : title
  const set = (selector: string, value: string) =>
    document.head.querySelector(selector)?.setAttribute('content', value)
  set('meta[name="description"]', description)
  set('meta[property="og:title"]', document.title)
  set('meta[property="og:description"]', description)
  set('meta[property="og:locale"]', en ? 'en_US' : 'zh_CN')
  const markdown = document.querySelector<HTMLLinkElement>(
    'link[rel="alternate"][type="text/markdown"]',
  )
  const index = document.querySelector<HTMLLinkElement>('link[rel="describedby"]')
  if (siteRoot) {
    if (markdown) markdown.href = siteRoot + documentPath(item?.id, en)
    if (index) index.href = siteRoot + documentPath(undefined, en)
  }
  if (!homepage) return
  const schema = document.head.querySelector('script[type="application/ld+json"]')
  if (schema) schema.textContent = pageSchema(homepage, item, en, copy)
  const url = (english: boolean) => homepage + pagePath(item?.id ?? '', english)
  set('meta[property="og:url"]', url(en))
  document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', url(en))
  for (const link of document.head.querySelectorAll<HTMLLinkElement>('link[hreflang]')) {
    link.href = url(link.hreflang !== 'zh-CN')
  }
}
