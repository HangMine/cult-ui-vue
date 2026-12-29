import { metrics } from './index'

// All comparisons are transient. Only the boolean result can arm a render check.
function normalize(value: string) {
  return value.trim().toUpperCase().replace(/\s+/g, ' ')
}
const samples = ['', 'HELLO VUE', '你好 VUE', 'CULT UI', 'CULT UI VUE 3', '12:34', '08:45', 'VUE 3']

// The detail preview owns this observer. Compact cards, downloaded demos and
// component code have no analytics dependency.
export function observePreview(root: HTMLElement, id: string) {
  if (!metrics) return
  const client = metrics
  const events = new AbortController()
  const board = id === 'lightboard'
  let pending: HTMLCanvasElement | undefined
  let observer: IntersectionObserver | undefined
  let timer: number | undefined
  let visible = false
  let composition: Element | undefined
  let edited = false

  function stopTimer() {
    clearTimeout(timer)
    timer = undefined
  }
  function cancel() {
    stopTimer()
    observer?.disconnect()
    observer = undefined
    pending = undefined
    visible = false
    client.signal.removeEventListener('abort', cancel)
  }
  function schedule() {
    stopTimer()
    if (!visible || document.visibilityState !== 'visible') return
    timer = window.setTimeout(() => {
      if (
        visible &&
        pending?.isConnected &&
        root.contains(pending) &&
        pending.clientWidth &&
        pending.clientHeight &&
        document.visibilityState === 'visible' &&
        !document.querySelector('dialog[open]')
      )
        client.track('lightboard_rendered', id)
      cancel()
    }, 1000)
  }
  function rendered() {
    if (!pending || observer || !window.IntersectionObserver) return
    const current = new IntersectionObserver(
      (entries) => {
        if (current !== observer) return
        for (const entry of entries) {
          visible =
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.5 &&
            entry.boundingClientRect.width > 0 &&
            entry.boundingClientRect.height > 0
          schedule()
        }
      },
      { threshold: [0, 0.5] },
    )
    observer = current
    current.observe(pending)
  }

  function interact(event: Event) {
    if (!(event.target instanceof Element)) return
    const target = event.target
    // Firefox can commit without an intermediate composing input. Chromium
    // sometimes sends an untrusted commit after a trusted composing edit.
    const commit = event.type === 'compositionend'
    if (commit) {
      const accepted = target === composition && (edited || event.isTrusted)
      composition = undefined
      edited = false
      if (!accepted) return
    } else if (!event.isTrusted) return
    // Vue may already have painted the committed text when Firefox delivers
    // its final input. Do not cancel that paint's visibility timer.
    if (
      event.type === 'input' &&
      pending &&
      observer &&
      target instanceof HTMLInputElement &&
      target.value === pending.getAttribute('aria-label')
    )
      return
    if (board) cancel()
    if (!client.active() || document.visibilityState !== 'visible') return
    if (event.type === 'compositionstart') {
      composition = target
      edited = false
      return
    }
    if (event instanceof InputEvent && event.isComposing) {
      edited = target === composition
      return
    }
    if (composition === target) return
    if (
      event.type === 'click' &&
      !target.closest('button, a[href], [role="button"], [role="tab"], [role="switch"]')
    )
      return
    if (event.type === 'pointerdown' && !target.matches('canvas[aria-keyshortcuts]')) return
    if (
      event.type === 'keydown' &&
      (!(event instanceof KeyboardEvent) ||
        !target.matches('canvas') ||
        !['Enter', ' ', 'Delete', 'Backspace'].includes(event.key))
    )
      return
    client.track('demo_interact', id)
    if (
      !board ||
      !(target instanceof HTMLInputElement) ||
      !['input', 'compositionend'].includes(event.type)
    )
      return
    const canvas = root.querySelector<HTMLCanvasElement>('canvas.cu-lightboard')
    const value = normalize(target.value)
    if (
      !canvas ||
      samples.includes(value) ||
      value === normalize(canvas.getAttribute('aria-label') ?? '')
    )
      return
    pending = canvas
    client.signal.addEventListener('abort', cancel, { once: true })
    // Vue applies v-model and flushes the board's text watcher in this turn.
    // A failed paint must never be credited by a later preset or redraw.
    requestAnimationFrame(() => {
      if (pending === canvas && !observer) cancel()
    })
  }
  for (const kind of ['click', 'input', 'compositionstart', 'compositionend', 'pointerdown', 'keydown'])
    root.addEventListener(kind, interact, { capture: true, signal: events.signal })
  document.addEventListener('visibilitychange', schedule, { signal: events.signal })
  return {
    rendered,
    dispose() {
      events.abort()
      cancel()
    },
  }
}
