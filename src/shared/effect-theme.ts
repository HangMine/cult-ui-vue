import { onMounted, onBeforeUnmount, ref, computed, type Ref } from 'vue'
type Theme = 'dark' | 'light'

/** An explicit component theme takes priority over the enclosing app and OS. */
export function useEffectTheme(el: Ref<HTMLElement | null>, theme: () => string | undefined) {
  const inherited = ref<Theme>('light')
  let cleanup: (() => void) | undefined
  onMounted(() => {
    if (!el.value) return
    const os = window.matchMedia?.('(prefers-color-scheme: dark)')
    function update() {
      const scope = el.value?.parentElement?.closest('[data-theme],[data-cu-theme],.dark,.light')
      const current = scope?.getAttribute('data-cu-theme') ?? scope?.getAttribute('data-theme')
      inherited.value =
        current === 'dark' || current === 'light'
          ? current
          : scope
            ? scope.classList.contains('dark')
              ? 'dark'
              : 'light'
            : os?.matches
              ? 'dark'
              : 'light'
    }
    update()
    const observer = new MutationObserver(update)
    for (let node = el.value.parentElement; node; node = node.parentElement)
      observer.observe(node, {
        attributes: true,
        attributeFilter: ['data-cu-theme', 'data-theme', 'class'],
      })
    os?.addEventListener('change', update)
    cleanup = () => {
      observer.disconnect()
      os?.removeEventListener('change', update)
    }
  })
  onBeforeUnmount(() => cleanup?.())
  return computed<Theme>(() =>
    theme() === 'dark' ? 'dark' : theme() === 'light' ? 'light' : inherited.value,
  )
}
