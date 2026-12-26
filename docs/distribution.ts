import metadata from '../package.json'
import { shallowRef } from 'vue'
import { siteRoot } from './navigation'
import { publicRoot } from './seo'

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

/** For a single-file gallery the archive is embedded and registry files share
 * content. Materialize a single selected item when the visitor requests it. */
export async function download(event: MouseEvent, file: string) {
  if (!offline) return
  event.preventDefault()
  if (file === 'credits.txt') {
    deliver(new Blob([bytes('credits')], { type: 'text/plain;charset=utf-8' }), file)
    return
  }
  if (file === archive) {
    deliver(new Blob([bytes('archive')], { type: 'application/gzip' }), archive)
    return
  }
  if (!source) {
    const { unzlibSync, strFromU8 } = await import('fflate')
    source = JSON.parse(strFromU8(unzlibSync(bytes('registry')))) as EmbeddedRegistry
  }
  const slug = file.replace(/^r\//, '').replace(/\.json$/, '')
  const entry = source.items[slug]
  if (!entry) throw new Error('Unknown registry entry')
  const files = entry.files.map((f) => ({ ...f, content: source!.contents[f.target] }))
  deliver(
    new Blob([JSON.stringify({ ...entry, files }, null, 2) + '\n'], { type: 'application/json' }),
    slug + '.json',
  )
}
