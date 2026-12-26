import type { SVGAttributes } from 'vue'

// Each drawing occupies the same 100 × 100 square. An illustration can supply
// its own ink color, or keep the multicolor swatches used by LogoCarousel.
const drawings = {
  Stack: (ink?: string) => (
    <g transform="rotate(-6 50 50)">
      <rect x="8" y="65" width="52" height="18" rx="8" fill={ink ?? '#007355'} />
      <rect x="24" y="43" width="52" height="18" rx="8" fill={ink ?? '#04ab7b'} />
      <rect x="40" y="21" width="52" height="18" rx="8" fill={ink ?? '#21d899'} />
    </g>
  ),
  Bloom: (ink?: string) => (
    <g fill={ink ?? '#eb7145'}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          d="M50 51C40 46 27 34 32 22C36 9 52 5 55 21C58 30 53 41 50 51"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </g>
  ),
  Pulse: (ink?: string) => (
    <g fill={ink ?? 'currentColor'} transform="rotate(15 50 50)">
      {[15, 26, 34, 32, 24, 16].map((r, i) => (
        <ellipse cx={22 + 11 * i} cy={50 + 7 * Math.sin(i * 1.3)} rx="4.55" ry={r} />
      ))}
    </g>
  ),
  Tile: (ink?: string) => (
    <g fill={ink ?? '#696fee'}>
      <path d="M14 16h34v34H14zm38 37h34v7a26 26 0 0 1-26 26h-8z" />
      <circle cx="69" cy="33" r="17" />
      <path d="M14 86V53h34a34 33 0 0 1-34 33" />
    </g>
  ),
  Loop: (ink?: string) => (
    <g
      fill="none"
      stroke={ink ?? 'currentColor'}
      stroke-width="9.8"
      stroke-linecap="round"
      transform="translate(2 8) scale(.93)"
    >
      <path d="M14 55q-12 34 17 27t9-29q-10-20 12-32" />
      <path d="M34 43q-12 34 17 27t9-29q-10-20 12-32" />
      <path d="M54 31q-12 34 17 27t9-29q-10-20 12-32" />
    </g>
  ),
  Grove: (ink?: string) => (
    <g fill={ink ?? '#008670'}>
      {[0, 90, 180, 270].map((angle) => (
        <path d="M48 48H10v-3a35 35 0 0 1 38-34z" transform={`rotate(${angle} 50 50)`} />
      ))}
    </g>
  ),
  Tide: (ink?: string) => (
    <g fill={ink ?? '#dc6e70'}>
      <path d="M12 23C33 2 64 31 88 14V30C65 47 35 19 12 39Z" />
      <path d="M12 47C33 26 64 55 88 38V54C65 71 35 43 12 63Z" />
      <path d="M12 71C33 50 64 79 88 62V78C65 95 35 67 12 87Z" />
    </g>
  ),
  Pixel: (ink?: string) => (
    <g fill={ink ?? '#526ed6'}>
      {[-2, -1, 0, 1, 2].map((x) =>
        [-2, -1, 0, 1, 2].map((y) => {
          const radius = Math.abs(x) + Math.abs(y)
          return radius > 2 ? null : (
            <rect x={43 + 16 * x} y={43 + 16 * y} width="14" height="14" rx={radius === 1 ? 7 : 3} />
          )
        }),
      )}
    </g>
  ),
}

export type Drawing = keyof typeof drawings
export function artwork(name: Drawing, ink?: string) {
  return drawings[name](ink)
}
export function glyph(name: Drawing, props: SVGAttributes = {}, ink?: string) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" {...props}>
      {artwork(name, ink)}
    </svg>
  )
}
