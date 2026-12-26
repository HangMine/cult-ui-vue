import { glyph } from './artwork'
import { defineComponent, useId } from 'vue'
import { useSvgMotion } from './motion'
export type GenerateFeature = {
  id: string
  title: string
  description: string
  badge?: string
}

export const FEATURES: GenerateFeature[] = [
  {
    id: 'text',
    title: 'Text',
    description:
      'Access the latest from every major model lab and provider. Power your AI features all through a single endpoint.',
  },
  {
    id: 'image',
    title: 'Image',
    description: 'Generate and edit with best-in-class image models, no extra setup.',
  },
  {
    id: 'video',
    title: 'Video',
    description: 'Ship production-ready video across a wide range of models with just a prompt.',
    badge: 'New',
  },
]

const TRAIL_CONFIGS = [
  { color: '#EBE51A', dur: 6.5 },
  { color: '#A4E600', dur: 4.1 },
  { color: '#2DDD69', dur: 5.7 },
  { color: '#FF904D', dur: 5.7 },
  { color: '#62DE00', dur: 4.9 },
  { color: '#FFBB3D', dur: 4.9 },
  { color: '#F8E52C', dur: 5.7 },
]

const TRAIL_PATHS = [
  {
    d: 'M617.415,100 h-61.743M555.673,100 h-74.252M506.605,200 A 123.097 400 0 0 0 481.421 100M506.605,200 h-106.605M400,200 h-106.605',
    cx: '617.415;617.415;555.673;481.421;506.605;400;293.395;293.395;0',
    cy: '100;100;100;100;200;200;200;200;0',
    r: '0;50;50;50;50;50;50;0;0',
    kt: '0;0.088;0.176;0.264;0.352;0.44;0.527;0.615;1',
    op: '0;1;1;1;1;1;1;0;0',
  },
  {
    d: 'M603.824,200 h-97.219M519.188,300 A 123.097 400 0 0 0 506.605 200',
    cx: '603.824;603.824;506.605;519.188;519.188;0',
    cy: '200;200;200;300;300;0',
    r: '0;50;50;50;0;0',
    kt: '0;0.098;0.195;0.293;0.39;1',
    op: '0;1;1;1;0;0',
  },
  {
    d: 'M718.264,300 h-90.382M627.882,300 A 235.355 400 0 0 0 603.824 200M603.824,200 h-97.219M506.605,200 h-106.605',
    cx: '718.264;718.264;627.882;603.824;506.605;400;400;0',
    cy: '300;300;300;200;200;200;200;0',
    r: '0;50;50;50;50;50;0;0',
    kt: '0;0.094;0.187;0.281;0.374;0.468;0.561;1',
    op: '0;1;1;1;1;1;0;0',
  },
  {
    d: 'M627.882,300 h-108.694M519.188,300 h-119.188M400,300 h-119.188M280.812,300 A -123.097 400 0 0 0 276.903 400',
    cx: '627.882;627.882;519.188;400;280.812;276.903;276.903;0',
    cy: '300;300;300;300;300;400;400;0',
    r: '0;50;50;50;50;50;0;0',
    kt: '0;0.094;0.187;0.281;0.374;0.468;0.561;1',
    op: '0;1;1;1;1;1;0;0',
  },
  {
    d: 'M318.579,100 h-74.252M244.327,100 h-61.743M182.585,100 A -328.701 400 0 0 0 115.336 200',
    cx: '318.579;318.579;244.327;182.585;115.336;115.336;0',
    cy: '100;100;100;100;200;200;0',
    r: '0;50;50;50;50;0;0',
    kt: '0;0.098;0.196;0.294;0.392;0.49;1',
    op: '0;1;1;1;1;0;0',
  },
  {
    d: 'M196.176,200 h-80.84M115.336,200 h-61.747M53.59,200 A -400 400 0 0 0 12.702 300',
    cx: '196.176;196.176;115.336;53.59;12.702;12.702;0',
    cy: '200;200;200;200;300;300;0',
    r: '0;50;50;50;50;0;0',
    kt: '0;0.098;0.196;0.294;0.392;0.49;1',
    op: '0;1;1;1;1;0;0',
  },
  {
    d: 'M280.812,300 h-108.694M172.118,300 h-90.382M81.736,300 h-69.035M12.702,300 A -400 400 0 0 0 0 400',
    cx: '280.812;280.812;172.118;81.736;12.702;0;0;0',
    cy: '300;300;300;300;300;400;400;0',
    r: '0;50;50;50;50;50;0;0',
    kt: '0;0.094;0.187;0.281;0.374;0.468;0.561;1',
    op: '0;1;1;1;1;1;0;0',
  },
]

/* ─── Icons ─── */
export function XIcon({ size = 16 }: { size?: number }) {
  return glyph('Pulse', { width: size, height: size })
}

export function OpenAIIcon({ size = 16 }: { size?: number }) {
  return glyph('Grove', { width: size, height: size }, 'currentColor')
}

export const BubbleTail = defineComponent(
  () => {
    const tailMaskId = `tail-mask-${useId().replace(/:/g, '')}`

    return () => (
      <svg
        fill="none"
        height="24"
        style={{ position: 'absolute', bottom: -2, left: -7, display: 'block' }}
        viewBox="0 0 24 24"
        width="24"
      >
        <title>Bubble Tail</title>
        {/* No full-rect fill: avoids a second “page color” that can mismatch the real parent behind the tail. */}
        <mask
          height="24"
          id={tailMaskId}
          maskUnits="userSpaceOnUse"
          style={{ maskType: 'alpha' }}
          width="24"
          x="0"
          y="0"
        >
          <path d="M0 0h24v24H0V0z" fill="#D9D9D9" />
        </mask>
        <g mask={`url(#${tailMaskId})`}>
          <path
            clip-rule="evenodd"
            d="M27-19C15.954-19 7-10.046 7 1c0 .335.008.669.025 1H7v10a15 15 0 01-3 9c4.116 0 7.845-1.658 10.555-4.342A19.915 19.915 0 0027 21c11.046 0 20-8.954 20-20s-8.954-20-20-20z"
            fill="var(--ga-surface)"
            fill-rule="evenodd"
          />
          <path
            d="M7.025 2v1h1.05l-.052-1.05-.998.05zM7 2V1H6v1h1zm-3 19l-.8-.6L2 22h2v-1zm10.555-4.342l.623-.783-.695-.553-.631.625.703.71zM8 1c0-10.493 8.507-19 19-19v-2C15.402-20 6-10.598 6 1h2zm.023.95A19.327 19.327 0 018 1H6c0 .352.009.702.026 1.05l1.997-.1zM7 3h.025V1H7v2zm1 9V2H6v10h2zm-3.2 9.6A16 16 0 008 12H6a14 14 0 01-2.8 8.4l1.6 1.2zm9.052-5.653A13.952 13.952 0 014 20v2c4.39 0 8.37-1.77 11.259-4.632l-1.407-1.42zM27 20c-4.47 0-8.577-1.542-11.822-4.125l-1.245 1.565A20.915 20.915 0 0027 22v-2zM46 1c0 10.493-8.507 19-19 19v2c11.598 0 21-9.402 21-21h-2zM27-18c10.493 0 19 8.507 19 19h2c0-11.598-9.402-21-21-21v2z"
            fill="var(--ga-border-svg)"
          />
        </g>
      </svg>
    )
  },
  { name: 'BubbleTail' },
)
export const TrailGrid = defineComponent(
  (props: { paused?: boolean }) => {
    const { svg } = useSvgMotion(() => !props.paused)
    const idPrefix = useId().replace(/:/g, '')
    const ggId = `${idPrefix}-gg`
    const gmgId = `${idPrefix}-gmg`
    const gmId = `${idPrefix}-gm`

    return () => (
      <svg
        ref={svg}
        aria-hidden="true"
        height="100%"
        style={{ overflow: 'visible', display: 'block' }}
        viewBox="-1 -1 802 402"
        width="100%"
      >
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id={ggId} x1="0" x2="0" y1="0" y2="400">
            <stop offset="0%" stop-color="var(--ga-grid)" />
            <stop offset="100%" stop-color="var(--ga-grid)" />
          </linearGradient>
          <linearGradient gradientTransform="rotate(90)" id={gmgId}>
            <stop offset=".7" stop-color="white" stop-opacity="1" />
            <stop offset="1" stop-color="white" stop-opacity="0" />
          </linearGradient>
          <mask id={gmId}>
            <rect fill={`url(#${gmgId})`} height="100%" width="100%" />
          </mask>
        </defs>
        <g mask={`url(#${gmId})`}>
          <circle cx="400" cy="400" fill="var(--ga-bg)" r="400" />
          {[-400, -328.701, -235.355, -123.097, 0, 123.097, 235.355, 328.701, 400].map((a) => (
            <path
              d={a <= 0 ? `M 400 800 A ${a} 400 0 0 0 400 0` : `M 400 0 A ${a} 400 0 0 0 400 800`}
              fill="none"
              key={`v-${a}`}
              stroke={`url(#${ggId})`}
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
          ))}
          {[
            [135.425, 100, 529.15],
            [53.59, 200, 692.82],
            [12.702, 300, 774.597],
            [0, 400, 800],
            [12.702, 500, 774.597],
            [53.59, 600, 692.82],
            [135.425, 700, 529.15],
          ].map(([x, y, w]) => (
            <path
              d={`M${x},${y} h${w}`}
              fill="none"
              key={`h-${y}`}
              stroke={`url(#${ggId})`}
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
          ))}
        </g>
        {TRAIL_CONFIGS.map((t, i) => {
          const p = TRAIL_PATHS[i]
          if (!p) return null
          const id = `t${i}`,
            dur = `${t.dur}s`
          return (
            <g key={id} mask={`url(#${gmId})`}>
              <path
                d={p.d}
                fill="none"
                stroke={`url(#${id}g)`}
                stroke-linecap="round"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              >
                <animate
                  attributeName="opacity"
                  dur={dur}
                  keyTimes={p.kt}
                  repeatCount="indefinite"
                  values={p.op}
                />
              </path>
              <defs>
                <radialGradient cx="100" cy="100" gradientUnits="userSpaceOnUse" id={`${id}g`} r="0">
                  <stop offset="0" stop-color={t.color} />
                  <stop offset="0.4" stop-color={t.color} />
                  <stop offset="1" stop-color={t.color} stop-opacity="0" />
                  <animate
                    attributeName="cx"
                    dur={dur}
                    keyTimes={p.kt}
                    repeatCount="indefinite"
                    values={p.cx}
                  />
                  <animate
                    attributeName="cy"
                    dur={dur}
                    keyTimes={p.kt}
                    repeatCount="indefinite"
                    values={p.cy}
                  />
                  <animate
                    attributeName="r"
                    dur={dur}
                    keyTimes={p.kt}
                    repeatCount="indefinite"
                    values={p.r}
                  />
                </radialGradient>
              </defs>
            </g>
          )
        })}
      </svg>
    )
  },
  { name: 'TrailGrid', props: ['paused'] },
)
export const textSample =
  'The studio windows catch the first light. Across the room, a wall of tiny green dots wakes up. Each row shares the same clock, but the message moves one column at a time. Open the editor, change a few words and watch the new pattern travel across the board. The rest of the room is still dark.'
