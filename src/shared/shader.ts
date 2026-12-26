import {
  getShaderColorFromString,
  ShaderFitOptions,
  type ShaderSizingParams,
} from '@paper-design/shaders'
export function sizing(input: ShaderSizingParams = {}) {
  return {
    u_fit: ShaderFitOptions[input.fit ?? 'none'],
    u_scale: input.scale ?? 1,
    u_rotation: input.rotation ?? 0,
    u_originX: input.originX ?? 0.5,
    u_originY: input.originY ?? 0.5,
    u_offsetX: input.offsetX ?? 0,
    u_offsetY: input.offsetY ?? 0,
    u_worldWidth: input.worldWidth ?? 0,
    u_worldHeight: input.worldHeight ?? 0,
  }
}
export const shaderColor = (value: string) => getShaderColorFromString(value)
export function colorList(values: string[], max: number) {
  const list = (values.length ? values : ['#ffffff']).slice(0, max)
  return { u_colors: list.map(shaderColor), u_colorsCount: list.length }
}
