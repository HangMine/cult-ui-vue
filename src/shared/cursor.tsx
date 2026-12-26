import type { CSSProperties } from 'vue'
export type CursorSide = 'left' | 'right'

function createSeededRandom(seed: string) {
  let hash = 2_166_136_261
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16_777_619)
  }
  let state = hash >>> 0
  return () => {
    state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0
    return state / 4_294_967_296
  }
}

export function CursorSvg({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      data-slot="collab-cursor-svg"
      fill="none"
      focusable="false"
      height="18"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      viewBox="0 0 17 18"
      width="17"
    >
      <path
        d="M15.5036 3.11002L12.5357 15.4055C12.2666 16.5204 10.7637 16.7146 10.22 15.7049L7.4763 10.6094L2.00376 8.65488C0.915938 8.26638 0.891983 6.73663 1.96711 6.31426L13.8314 1.65328C14.7729 1.28341 15.741 2.12672 15.5036 3.11002ZM7.56678 10.6417L7.56645 10.6416C7.56656 10.6416 7.56667 10.6416 7.56678 10.6417L7.65087 10.4062L7.56678 10.6417Z"
        fill="currentColor"
        stroke="white"
        stroke-width="1.5"
      />
    </svg>
  )
}

export const makeCursors = () => {
  const names = ['John', 'Jane', 'Jim', 'Jill', 'Jack', 'Mina'] as const
  const colors = ['#7c3aed', '#2563eb', '#be185d', '#c2410c', '#047857', '#0f766e'] as const
  const random = createSeededRandom('cursor-demo')
  const colorPool = [...colors]
  for (let i = colorPool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[colorPool[i], colorPool[j]] = [colorPool[j], colorPool[i]]
  }
  const placed: Array<{ x: number; y: number }> = []
  return names.map((name, index) => {
    const minDistance = 44
    let x = 0
    let y = 0

    for (let attempt = 0; attempt < 30; attempt += 1) {
      const angle = random() * Math.PI * 2
      const spreadX = 54 + random() * 42
      const spreadY = 26 + random() * 28
      const candidateX = Math.round(Math.cos(angle) * spreadX)
      const candidateY = Math.round(Math.sin(angle) * spreadY)
      const isFarEnough = placed.every((point) => {
        const dx = point.x - candidateX
        const dy = point.y - candidateY
        return Math.hypot(dx, dy) >= minDistance
      })

      x = candidateX
      y = candidateY
      if (isFarEnough) break
    }

    placed.push({ x, y })
    const side: CursorSide = random() > 0.5 ? 'left' : 'right'
    const color = colorPool.pop() ?? colors[Math.floor(random() * colors.length)]
    return {
      name,
      color,
      side,
      delay: index > 1,
      style: {
        left: `calc(50% + ${x}px)`,
        bottom: `calc(48% + ${y}px)`,
      } satisfies CSSProperties,
    }
  })
}
