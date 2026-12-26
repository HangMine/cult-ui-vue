import { landMask } from './land'

type Vector = [number, number, number]
export type Arc = [Vector, Vector, Vector]
export type Location = [number, number]
export function vector([lat, lon]: Location): Vector {
  const y = (lat * Math.PI) / 180,
    x = (lon * Math.PI) / 180
  return [Math.cos(x) * Math.cos(y), Math.sin(y), -Math.sin(x) * Math.cos(y)]
}
export function arcMidpoint(from: Location, to: Location, radius: number, altitude: number): Vector {
  const start = vector(from),
    end = vector(to)
  const sum: Vector = [start[0] + end[0], start[1] + end[1], start[2] + end[2]]
  const length = Math.hypot(...sum)
  if (length < 1e-5) return start
  const factor = radius * 0.25 + (0.5 * (radius + altitude)) / length
  return [sum[0] * factor, sum[1] * factor, sum[2] * factor]
}
// COBE uses an orthographic projection, with the surface at 0.8 of half the canvas.
// Compute label positions independently so that CSS anchor positioning isn't required.
export function projection(phi: number, theta: number) {
  const cp = Math.cos(phi),
    sp = Math.sin(phi),
    ct = Math.cos(theta),
    st = Math.sin(theta)
  return ([x, y, z]: Vector, radius = 1) => {
    const rz = z * cp - x * sp
    const u = radius * (x * cp + z * sp),
      v = radius * (y * ct - rz * st)
    return {
      x: (u + 1) * 0.5,
      y: (1 - v) * 0.5,
      visible: y * st + rz * ct >= 0 || u * u + v * v >= 0.64,
    }
  }
}

let sample: Promise<Vector[]> | undefined
/** Use the same land mask for a lower-cost Canvas 2D renderer without WebGL. */
function landPoints() {
  return (sample ??= new Promise<Vector[]>((resolve) => {
    const img = new Image()
    img.onload = () => {
      const map = document.createElement('canvas')
      map.width = img.naturalWidth
      map.height = img.naturalHeight
      const ctx = map.getContext('2d')
      if (!ctx) return resolve([])
      ctx.drawImage(img, 0, 0)
      const pixels = ctx.getImageData(0, 0, map.width, map.height).data
      const points: Vector[] = []
      const n = 7900
      for (let i = 0; i < n; i++) {
        const lat = (Math.asin(1 - (2 * (i + 0.5)) / n) * 180) / Math.PI
        const lon = ((i * 137.50776) % 360) - 180
        const u = Math.floor(((lon + 180) / 360) * map.width)
        const v = Math.floor(((90 - lat) / 180) * map.height)
        if ((pixels[(v * map.width + u) * 4] ?? 0) > 125) points.push(vector([lat, lon]))
      }
      resolve(points)
    }
    img.onerror = () => resolve([])
    img.src = landMask
  }))
}
export async function createFlatRenderer(canvas: HTMLCanvasElement) {
  const points = await landPoints()
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  return (project: ReturnType<typeof projection>, dark: boolean, markers: Vector[], arcs: Arc[]) => {
    const w = canvas.width
    ctx.clearRect(0, 0, w, w)
    const gradient = ctx.createRadialGradient(0.38 * w, 0.29 * w, 0.08 * w, w * 0.5, w * 0.5, w * 0.4)
    gradient.addColorStop(0, dark ? '#303846' : '#fff')
    gradient.addColorStop(1, dark ? '#14171e' : '#e6ecf7')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(w / 2, w / 2, w * 0.4, 0, Math.PI * 2)
    ctx.fill()
    const dots = (vectors: Vector[], size: number, color: string, r: number) => {
      ctx.fillStyle = color
      ctx.beginPath()
      for (const point of vectors) {
        const p = project(point, r)
        if (!p.visible) continue
        ctx.moveTo(w * p.x + size, w * p.y)
        ctx.arc(w * p.x, w * p.y, size, 0, Math.PI * 2)
      }
      ctx.fill()
    }
    dots(points, w * 0.0024, dark ? '#8390a9' : '#96a5c0', 0.8)
    const ink = dark ? '#77caff' : '#4775dd'
    dots(markers, w * 0.011, ink, 0.81)
    ctx.strokeStyle = ink
    ctx.lineWidth = Math.max(1, w * 0.002)
    for (const [start, mid, end] of arcs) {
      const a = project(start, 0.81),
        b = project(mid),
        c = project(end, 0.81)
      if (!b.visible || (!a.visible && !c.visible)) continue
      ctx.beginPath()
      ctx.moveTo(w * a.x, w * a.y)
      ctx.quadraticCurveTo(
        w * (2 * b.x - (a.x + c.x) * 0.5),
        w * (2 * b.y - (a.y + c.y) * 0.5),
        w * c.x,
        w * c.y,
      )
      ctx.stroke()
    }
  }
}
