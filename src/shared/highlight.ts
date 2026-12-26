import hljs from 'highlight.js/lib/core'
import xml from 'highlight.js/lib/languages/xml'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import css from 'highlight.js/lib/languages/css'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'
const syntax = hljs.newInstance()
for (const [name, fn] of Object.entries({ xml, javascript, typescript, css, json, bash }))
  syntax.registerLanguage(name, fn)
syntax.registerAliases(['vue', 'html'], { languageName: 'xml' })
syntax.registerAliases(['tsx', 'ts'], { languageName: 'typescript' })
/** Return only escaped source and highlighter markup, including for unknown languages. */
export function highlightCode(code: string, lang: string) {
  const language = lang.toLowerCase()
  if (!syntax.getLanguage(language))
    return code.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  return syntax.highlight(code, { language, ignoreIllegals: true }).value
}
