export interface GradientStop {
  color: string
  position: number
}
export interface GradientType {
  stops: GradientStop[]
  centerX: number
  centerY: number
}
export const defaultGradients: GradientType[] = [
  {
    stops: [
      { color: '#FFD6A5', position: 0 },
      { color: '#FFADAD', position: 25 },
      { color: '#FFC6FF', position: 50 },
      { color: 'transparent', position: 75 },
    ],
    centerX: 50,
    centerY: 50,
  },
  {
    stops: [
      { color: '#A0C4FF', position: 0 },
      { color: '#BDB2FF', position: 25 },
      { color: '#CAFFBF', position: 50 },
      { color: 'transparent', position: 75 },
    ],
    centerX: 60,
    centerY: 40,
  },
  {
    stops: [
      { color: '#9BF6FF', position: 0 },
      { color: '#FDFFB6', position: 25 },
      { color: '#FFAFCC', position: 50 },
      { color: 'transparent', position: 75 },
    ],
    centerX: 40,
    centerY: 60,
  },
]
