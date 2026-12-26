import type { NativeElements } from 'vue'

type VueConstructor = new (...args: never[]) => { $props: object }
type WithAttributes<C extends VueConstructor, Tag extends keyof NativeElements> = new () => Omit<
  InstanceType<C>,
  '$props'
> & {
  $props: InstanceType<C>['$props'] & Omit<NativeElements[Tag], keyof InstanceType<C>['$props']>
}

/** Include the native attributes forwarded by a render function in its public type.
 * Only use for a component that spreads attrs onto the given element at runtime. */
export function withNativeAttrs<C extends VueConstructor, Tag extends keyof NativeElements>(
  _tag: Tag,
  component: C,
): WithAttributes<C, Tag> {
  return component as unknown as WithAttributes<C, Tag>
}
