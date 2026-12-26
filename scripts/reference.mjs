/** Document the public Vue types actually delivered by the package. Do not
 * interpret React props or execute a component to guess its contract. */
import ts from 'typescript'
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const library = JSON.parse(readFileSync('catalog/library.json', 'utf8'))
const names = library.map((item) => 'dist/items/' + item.id + '.d.ts')
const program = ts.createProgram(names, {
  target: ts.ScriptTarget.ESNext,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
  types: [],
  jsx: ts.JsxEmit.Preserve,
  jsxImportSource: 'vue',
})
const checker = program.getTypeChecker()
const flags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope
const result = {}
let parts = 0,
  props = 0,
  events = 0,
  slots = 0
const internal = /^(?:\$|__|onVnode|key$|class$|style$|ref$|ref_for$|ref_key$)/
function resolveType(symbol, scope) {
  return checker.getTypeOfSymbolAtLocation(
    symbol,
    symbol.valueDeclaration ?? symbol.declarations?.[0] ?? scope,
  )
}
function member(t, key, where) {
  const entry = t?.getProperty(key)
  return entry ? resolveType(entry, where) : undefined
}
function label(t, scope) {
  const raw = checker.typeToString(t, scope, flags)
  return raw
    .replaceAll(/import\("[^"]+"\)\./g, '')
    .replace(/\s*\|\s*undefined$/, '')
    .replaceAll(/__VLS_[a-zA-Z0-9]+/g, 'unknown')
}
// A typed Vue Slot<T> takes a rest tuple [T]. Template slots normally take T directly.
function slotParameters(fn, scope) {
  const call = fn.getNonNullableType().getCallSignatures()[0]
  if (!call?.parameters.length) return []
  let context = resolveType(call.parameters[0], scope).getNonNullableType()
  if (checker.isTupleType(context)) context = checker.getTypeArguments(context)[0]
  if (!context || !(context.flags & (ts.TypeFlags.Object | ts.TypeFlags.Intersection))) return []
  if (checker.isArrayType(context)) return []
  return context
    .getProperties()
    .map((p) => p.name)
    .filter((key) => !internal.test(key))
}
function signature(component, scope) {
  const t = resolveType(component, scope)
  const instance = t.getConstructSignatures().map((s) => s.getReturnType())
  const functional = t.getCallSignatures()[0]
  let params = instance.map((i) => member(i, '$props', scope)).find(Boolean)
  const slotType = instance
    .map((i) => member(i, '$slots', scope))
    .find((sl) => sl?.getProperties().length)
  if (!params && functional?.parameters.length) {
    const result = label(functional.getReturnType(), scope)
    if (/VNode|Element/.test(result)) params = resolveType(functional.parameters[0], scope)
  }
  if (!params) return null
  const fields = [],
    listeners = []
  for (const p of params.getProperties()) {
    const key = p.getName()
    if (internal.test(key) || key === 'is') continue
    // Omit DOM attributes inherited from the HTML element and framework internals.
    if (
      p.declarations?.every((d) =>
        /node_modules\/(?:\.pnpm\/[^/]+\/node_modules\/)?(?:@vue\/|vue\/|typescript\/)/.test(
          d.getSourceFile().fileName.replaceAll('\\', '/'),
        ),
      )
    )
      continue
    let type = label(resolveType(p, scope), scope)
    if (type.length > 520) type = type.slice(0, 510) + '…'
    const required = !(p.flags & ts.SymbolFlags.Optional)
    if (/^on[A-Z]/.test(key)) {
      const event = key[2].toLowerCase() + key.slice(3)
      listeners.push([event, type.replace(/^\((\(.*\) => (?:any|void))\)$/, '$1')])
    } else fields.push([key, type, required])
  }
  const slotNames = [],
    slotProps = {}
  for (const slot of slotType?.getProperties() ?? []) {
    if (internal.test(slot.name)) continue
    slotNames.push(slot.name)
    const keys = slotParameters(resolveType(slot, scope), scope)
    if (keys.length) slotProps[slot.name] = keys
  }
  // Dynamic view and wizard slots also accept a property bag.
  const indexed = slotType?.getStringIndexType()
  if (indexed) {
    const keys = slotParameters(indexed, scope)
    if (keys.length) {
      const name = keys.includes('step') ? '[step.id]' : '[view]'
      slotNames.push(name)
      slotProps[name] = keys
    }
  }
  if (!fields.length && !slotNames.length && !listeners.length) return null
  fields.sort((a, b) => Number(b[2]) - Number(a[2]))
  return {
    props: fields,
    events: listeners,
    slots: slotNames,
    ...(Object.keys(slotProps).length ? { slotProps } : {}),
  }
}
for (const [i, row] of library.entries()) {
  const scope = program.getSourceFile(names[i])
  assert(scope, 'Run build:lib before generating docs')
  const api = checker.getExportsOfModule(checker.getSymbolAtLocation(scope))
  const entries = {}
  function record(name, symbol) {
    const shape = signature(symbol, scope)
    if (!shape || entries[name]) return
    entries[name] = shape
    parts++
    props += shape.props.length
    events += shape.events.length
    slots += shape.slots.length
  }
  for (const name of [row.component, ...row.parts]) {
    if (!/^[A-Z]/.test(name)) continue
    const sym = api.find((x) => x.name === name)
    if (!sym) continue
    const resolved = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym
    record(name, resolved)
    // These two public exports group Vue components into a namespace.
    if (name === 'StickySection' || name === 'OSSSectionComponents') {
      for (const part of resolveType(resolved, scope).getProperties()) {
        record(name + '.' + part.name, part)
      }
    }
  }
  result[row.id] = entries
}
const output = JSON.stringify(result, null, 2) + '\n'
assert(!output.includes('node_modules') && !output.includes(':/Users/'), 'Absolute path in reference')
assert(result['halo-button'].HaloButton.events.some((e) => e[0] === 'click'))
assert(result.lightboard.LightBoard.props.some(([k, t, r]) => k === 'text' && r))
assert.deepEqual(result['terminal-animation'].TerminalAnimationOutput.slotProps.renderLine, [
  'line',
  'index',
  'visible',
])
assert(
  result['feature-sticky-section']['StickySection.Root'].slotProps.default.includes('scrollToPanel'),
)
assert(result['wizard-expandable'].WizardExpandable.slotProps['[step.id]'].includes('step'))
writeFileSync('catalog/reference.json', output)
console.log(
  parts,
  'documented components and parts ·',
  props,
  'props ·',
  events,
  'events ·',
  slots,
  'slots',
)
console.log(
  'With API details:',
  Object.values(result).filter((o) => Object.keys(o).length).length,
  'of',
  library.length,
  'modules',
)
