import metadata from '../package.json'
import { shallowRef } from 'vue'
import { siteRoot } from './navigation'
import { publicRoot } from './seo'
import { noticeKit } from './usage'
import type { DemoItem } from './demo'

export const version = metadata.version
export const vueRange = metadata.peerDependencies.vue
const project = metadata as { homepage?: string; repository?: string | { url: string } }
export const publicSite = publicRoot(project.homepage)
const repo = project.repository
const repoUrl = (typeof repo === 'string' ? repo : (repo?.url ?? ''))
  .replace(/^git\+/, '')
  .replace(/\.git$/, '')
export const repository = repoUrl.startsWith('https://') ? repoUrl : ''
export const archive = metadata.name + '-' + version + '.tgz'
export const offline = !!document.getElementById('cult-archive')
export const distributionUrl = (file: string) =>
  (import.meta.env.DEV ? './site/' : siteRoot || './') + file
const localFiles = shallowRef(new Set<string>())
export const canDownload = (file: string) => !import.meta.env.DEV || localFiles.value.has(file)

export async function refreshDownloads() {
  if (!import.meta.env.DEV) return
  try {
    const res = await fetch('./__gallery/downloads')
    if (!res.ok) throw new Error('Build output unavailable')
    localFiles.value = new Set<string>(await res.json())
  } catch {
    localFiles.value = new Set<string>()
  }
}

interface SourceFile {
  path: string
  target: string
  type: string
  content?: string
}
interface SourceEntry {
  name: string
  dependencies: string[]
  files: SourceFile[]
}
interface EmbeddedRegistry {
  items: Record<string, SourceEntry>
  contents: Record<string, string>
}
let source: EmbeddedRegistry | undefined
let documents: Record<string, string> | undefined

function bytes(id: string) {
  const text = document.getElementById('cult-' + id)?.textContent
  if (!text) throw new Error('Missing embedded file: ' + id)
  const data = atob(text)
  return Uint8Array.from(data, (c) => c.charCodeAt(0))
}
function deliver(blob: Blob, filename: string) {
  const anchor = document.createElement('a')
  const url = URL.createObjectURL(blob)
  anchor.href = url
  anchor.download = filename
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}

export async function readDocument(path: string, signal: AbortSignal) {
  if (offline) {
    if (!documents) {
      const { unzlibSync, strFromU8 } = await import('fflate')
      documents = JSON.parse(strFromU8(unzlibSync(bytes('documents')))) as Record<string, string>
    }
    if (!documents[path]) throw new Error('Missing embedded document')
    return documents[path]
  }
  const response = await fetch(distributionUrl(path), { signal })
  const text = await response.text()
  if (!response.ok || !text.startsWith('# ')) throw new Error('Cannot read ' + path)
  return text
}

export function downloadDocument(text: string, path: string) {
  const mime = path.endsWith('.md') ? 'text/markdown' : 'text/plain'
  deliver(new Blob([text], { type: mime + ';charset=utf-8' }), path.split('/').at(-1)!)
}

async function embeddedItem(slug: string) {
  if (!source) {
    const { unzlibSync, strFromU8 } = await import('fflate')
    source = JSON.parse(strFromU8(unzlibSync(bytes('registry')))) as EmbeddedRegistry
  }
  const entry = source.items[slug]
  if (!entry) throw new Error('Unknown registry entry')
  const files = entry.files.map((f) => ({ ...f, content: source!.contents[f.target] }))
  return { ...entry, files }
}

/** Only read the current demo, from the same origin or the single-file archive. */
export async function readDemo(id: string, signal: AbortSignal): Promise<DemoItem> {
  const name = id + '-demo'
  if (offline) return embeddedItem(name)
  const response = await fetch(distributionUrl('r/' + name + '.json'), { signal })
  if (!response.ok) throw new Error('Cannot read ' + name)
  return response.json()
}

export async function downloadProject(files: Record<string, string>, filename: string) {
  const { zipSync, strToU8 } = await import('fflate')
  const data = Object.fromEntries(Object.entries(files).map(([name, value]) => [name, strToU8(value)]))
  const bytes = zipSync(data, { level: 4 })
  deliver(new Blob([new Uint8Array(bytes)], { type: 'application/zip' }), filename)
}

export async function download(event: MouseEvent, file: string) {
  if (!offline) return
  event.preventDefault()
  if (file === 'credits.txt') {
    deliver(new Blob([bytes('credits')], { type: 'text/plain;charset=utf-8' }), file)
    return
  }
  if (file === noticeKit) {
    deliver(new Blob([bytes('notices')], { type: 'application/zip' }), file)
    return
  }
  if (file === archive) {
    deliver(new Blob([bytes('archive')], { type: 'application/gzip' }), archive)
    return
  }
  const slug = file.replace(/^r\//, '').replace(/\.json$/, '')
  const entry = await embeddedItem(slug)
  deliver(
    new Blob([JSON.stringify(entry, null, 2) + '\n'], { type: 'application/json' }),
    slug + '.json',
  )
}
