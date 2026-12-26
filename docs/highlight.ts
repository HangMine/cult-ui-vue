import core from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import typescript from 'highlight.js/lib/languages/typescript'
import css from 'highlight.js/lib/languages/css'

// XML delegates <script> and <style> to these exact language IDs. The TS
// grammar also parses plain JS, JSX and TSX. Keep this mapping gallery-local.
const syntax = core.newInstance()
syntax.registerLanguage('xml', xml)
syntax.registerLanguage('javascript', typescript)
syntax.registerLanguage('css', css)

export function highlightCode(code: string, filename: string) {
  const language = filename.endsWith('.vue') ? 'xml' : 'javascript'
  return syntax.highlight(code, { language }).value
}
