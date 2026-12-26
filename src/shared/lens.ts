import { ref } from 'vue'
export interface ShaderConfig {
  variation: number
  color1: string
  color2: string
  color3: string
  color4: string
  enableHover: boolean
  invertMouse: boolean
  width: string
  height: string
}
export const configAtom = ref<ShaderConfig>({
  variation: 3,
  color1: '#D5F981',
  color2: '#A1BBE7',
  color3: '#F2BAE2',
  color4: '#68E8FA',
  enableHover: true,
  invertMouse: true,
  width: '100%',
  height: '400px',
})
