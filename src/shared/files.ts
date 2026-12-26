// Extension rules and byte formatting from Cult UI. MIT.
export function formatFileBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return '—'
  }
  if (bytes < 1024) {
    return `${bytes} B`
  }
  if (bytes < 1024 * 1024) {
    const kb = bytes / 1024
    return `${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB`
  }
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(1)} MB`
}

export type FilePlaceholderKind = 'generic' | 'pdf' | 'doc' | 'sheet' | 'txt' | 'json' | 'md' | 'ppt'

export function inferPlaceholderKind(file: File): FilePlaceholderKind {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  const t = file.type

  if (t === 'application/pdf' || ext === 'pdf') {
    return 'pdf'
  }
  if (t.includes('wordprocessingml') || t === 'application/msword' || ext === 'doc' || ext === 'docx') {
    return 'doc'
  }
  if (
    t.includes('spreadsheet') ||
    t.includes('excel') ||
    t === 'text/csv' ||
    ['xls', 'xlsx', 'csv', 'ods'].includes(ext)
  ) {
    return 'sheet'
  }
  if (t === 'text/plain' || ext === 'txt') {
    return 'txt'
  }
  if (t.includes('json') || ext === 'json') {
    return 'json'
  }
  if (ext === 'md' || ext === 'mdx' || t.includes('markdown')) {
    return 'md'
  }
  if (t.includes('presentation') || t.includes('powerpoint') || ext === 'ppt' || ext === 'pptx') {
    return 'ppt'
  }
  return 'generic'
}
