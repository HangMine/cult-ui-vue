import { computed, ref, type Ref } from 'vue'

/** Controlled when the supplied value is defined, otherwise keep local state. */
export function useControllable<T>(
  source: () => T | undefined,
  initial: T,
  change: (value: T) => void,
) {
  const local = ref(initial) as Ref<T>
  return computed<T>({
    get: () => (source() === undefined ? local.value : (source() as T)),
    set: (value) => {
      if (source() === undefined) local.value = value
      change(value)
    },
  })
}
export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
