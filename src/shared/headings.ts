export type Size = 'default' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xll' | 'xxxl'
export type Weight = 'default' | 'thin' | 'base' | 'semi' | 'bold' | 'black'
export type Variant = 'default' | 'pink' | 'secondary' | 'light'
export interface HeadingOptions {
  size?: Size
  weight?: Weight
  variant?: Variant
}
export function headingVariants({
  size = 'default',
  weight = 'default',
  variant = 'default',
}: HeadingOptions = {}) {
  return [
    'cu-gradient-heading',
    'cu-text-' + size,
    'cu-weight-' + weight,
    'cu-gradient-' + variant,
  ].join(' ')
}
