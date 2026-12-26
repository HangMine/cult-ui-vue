import { readFileSync } from 'node:fs'
const api = JSON.parse(readFileSync('catalog/api-upstream.json', 'utf8')).entries
const reference = JSON.parse(readFileSync('catalog/reference.json', 'utf8'))
/** A successful re-export with a never or any type is still unusable. */
export function contracts(prefix) {
  const lines = [
    'type Concrete<T> = [T] extends [never] ? false : 0 extends (1 & T) ? false : true',
    'type Check<T extends true> = T',
  ]
  for (const [id, row] of Object.entries(api)) {
    const ref = "import('" + prefix + id + "')"
    for (const type of row.types)
      lines.push('type Contract' + lines.length + ' = Check<Concrete<' + ref + '.' + type + '>>')
    for (const name of [...row.values, ...(row.main ? ['default'] : [])])
      lines.push('type Value' + lines.length + ' = Check<Concrete<typeof ' + ref + '.' + name + '>>')
    // Every documented slot with a scope must expose the same keys in a consuming project.
    for (const [part, entry] of Object.entries(reference[id])) {
      for (const [name, keys] of Object.entries(entry.slotProps ?? {})) {
        const slot = name.startsWith('[') ? 'custom' : name
        const alias = 'Scope' + lines.length
        const slots = 'InstanceType<typeof ' + ref + '.' + part + ">['$slots']"
        lines.push(
          'type ' + alias + ' = Parameters<NonNullable<' + slots + "['" + slot + "']>>[0]",
          'type ' + alias + 'Valid = Check<Concrete<' + alias + '>>',
          'type ' +
            alias +
            'Keys = Check<' +
            keys.map((s) => JSON.stringify(s)).join(' | ') +
            ' extends keyof ' +
            alias +
            ' ? true : false>',
        )
      }
    }
  }
  return lines.join('\n') + '\n'
}
