import type { VNode } from 'vue'
const observers = new WeakMap<Element, IntersectionObserver>()
export function observeDrawing(vnode: VNode) {
  const el = vnode.el as SVGSVGElement
  if (
    typeof IntersectionObserver === 'undefined' ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  el.setAttribute('data-cu-draw', 'pending')
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.intersectionRatio >= 0.25)) {
        el.setAttribute('data-cu-draw', 'active')
        observer.disconnect()
        observers.delete(el)
      }
    },
    { threshold: 0.25 },
  )
  observer.observe(el)
  observers.set(el, observer)
}
export function unobserveDrawing(vnode: VNode) {
  const el = vnode.el as SVGSVGElement
  observers.get(el)?.disconnect()
  observers.delete(el)
}
export function strokeDrawProps(staggerIndex: number, duration = 0.72, opacity = false) {
  return {
    pathLength: 1,
    'data-cu-pen': opacity ? 'dot' : 'line',
    style: { '--cu-delay': staggerIndex * 0.009 + 's', '--cu-duration': duration + 's' },
  }
}

export const drawingHooks = { onVnodeMounted: observeDrawing, onVnodeBeforeUnmount: unobserveDrawing }
