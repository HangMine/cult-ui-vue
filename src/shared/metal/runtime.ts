/** Vue lifecycle adapter for the MIT metal-fx 1.0.4 rendering engine. */
import { PRESETS, type PresetName, type PresetTheme } from './presets'
import { injectGlow, updateGlow } from './glow/glow'
import { addReflectionTarget, removeReflectionTarget } from './reflection/paint'
import { scheduleReflectionPaint } from './reflection/reflectionScheduler'
import {
  createInstance,
  destroyInstance,
  registerGlowInstance,
  unregisterGlowInstance,
  setGlowCallback,
  setInstanceVisible,
  updateInstance,
} from './renderer/loop'
import type { MetalFxInstance } from './renderer/core'

export interface MetalState {
  theme: PresetTheme
  preset: PresetName
  circle: boolean
  glow: boolean
  width: number
  height: number
  radius: number
  scale: number
  shaderScale: number
  stroke: number
  strength: number
  paused: boolean
  visible: boolean
  targets: HTMLElement[]
}
const lights = new WeakMap<
  MetalFxInstance,
  { handles: ReturnType<typeof injectGlow>; theme: PresetTheme }
>()
setGlowCallback((instance, now) => {
  const light = lights.get(instance)
  if (light) updateGlow(light.handles, instance, now, instance.opacityMul, light.theme)
})

export function mountMetal(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  copied: () => void,
  initial: MetalState,
) {
  const instance = createInstance({
    hostCanvas: canvas,
    cssWidth: initial.width,
    cssHeight: initial.height,
    cornerRadius: initial.radius,
    kind: initial.circle ? 'circle' : 'pill',
    paused: initial.paused,
    scale: initial.scale,
    onFirstCopy: copied,
  })
  let state: MetalState | undefined
  const targets = new Set<HTMLElement>()
  function update(next: MetalState) {
    const size =
      !state ||
      state.width !== next.width ||
      state.height !== next.height ||
      state.radius !== next.radius ||
      state.circle !== next.circle ||
      state.scale !== next.scale
    if (size || !state || state.glow !== next.glow || state.theme !== next.theme) {
      host.replaceChildren()
      if (next.glow) {
        const handles = injectGlow(host, {
          width: next.width,
          height: next.height,
          cornerRadius: next.radius,
          kind: next.circle ? 'circle' : 'pill',
          scale: next.scale,
        })
        lights.set(instance, { handles, theme: next.theme })
        registerGlowInstance(instance)
      } else {
        lights.delete(instance)
        unregisterGlowInstance(instance)
      }
    }
    if (
      size ||
      !state ||
      state.preset !== next.preset ||
      state.theme !== next.theme ||
      state.stroke !== next.stroke ||
      state.shaderScale !== next.shaderScale ||
      state.strength !== next.strength
    ) {
      instance.everCopied = false
    }
    instance.material = PRESETS[next.preset].modes[next.theme]
    updateInstance(instance, {
      cssWidth: next.width,
      cssHeight: next.height,
      cornerRadius: next.radius,
      kind: next.circle ? 'circle' : 'pill',
      opacityMul: next.strength,
      scale: next.scale,
      shaderScale: next.shaderScale,
      ringCssPx: next.stroke,
      paused: next.paused,
    })
    setInstanceVisible(instance, next.visible)
    const desired = new Set(next.theme === 'dark' && next.visible ? next.targets : [])
    for (const old of targets)
      if (!desired.has(old)) {
        removeReflectionTarget(old)
        targets.delete(old)
      }
    for (const el of desired) {
      if (targets.has(el) || el === root || root.contains(el) || el.contains(root)) continue
      if (addReflectionTarget(el, instance, root)?.anchor === instance) targets.add(el)
    }
    instance.onAfterFrame = targets.size ? scheduleReflectionPaint : undefined
    if (targets.size) scheduleReflectionPaint()
    state = next
  }
  function dispose() {
    for (const target of targets) removeReflectionTarget(target)
    targets.clear()
    lights.delete(instance)
    unregisterGlowInstance(instance)
    destroyInstance(instance)
    host.replaceChildren()
  }
  try {
    update(initial)
  } catch (e) {
    dispose()
    throw e
  }
  function suspend() {
    if (state?.visible) update({ ...state, visible: false })
  }
  return { update, suspend, dispose }
}
