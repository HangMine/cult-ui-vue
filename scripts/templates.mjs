/** Validate demo templates too. A type check alone may miss invalid multi-line handlers. */
import { readFileSync, readdirSync } from 'node:fs'
import { parse, compileTemplate } from '@vue/compiler-sfc'

let count = 0
const errors = []
for (const dir of ['src', 'registry', 'examples', 'docs', 'tests']) {
  const files = readdirSync(dir, { recursive: true }).filter((name) => name.endsWith('.vue'))
  for (const name of files) {
    const filename = dir + '/' + name.replaceAll('\\', '/')
    const parsed = parse(readFileSync(filename, 'utf8'), { filename })
    const template = parsed.descriptor.template
    const problems = [...parsed.errors]
    if (template) {
      count++
      problems.push(
        ...compileTemplate({
          source: template.content,
          filename,
          id: 'template-audit',
          compilerOptions: { expressionPlugins: ['typescript'] },
        }).errors,
      )
    }
    for (const err of problems) {
      const line = (template?.loc.start.line ?? 1) + (err.loc?.start.line ?? 1) - 1
      errors.push(filename + ':' + line + ' ' + (err.message ?? err))
    }
  }
}
if (errors.length) throw Error(errors.join('\n'))
console.log('Vue templates compiled', count)
