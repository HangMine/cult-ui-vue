import type { SVGAttributes, VNode } from 'vue'

// Gradients live in each symbol so multiple displays can share a document.
export function makeDockIcons(prefix: string) {
  function symbol(
    name: string,
    light: string,
    color: string,
    shade: string,
    render: (paint: string) => VNode,
  ) {
    const id = `${prefix}-dock-${name}`
    const icon = (props: SVGAttributes) => (
      <svg viewBox="0 0 48 48" {...props}>
        <defs>
          <radialGradient id={id} cx=".32" cy=".15" r=".86">
            <stop stop-color={light} />
            <stop offset=".58" stop-color={color} />
            <stop offset="1" stop-color={shade} />
          </radialGradient>
        </defs>
        {render(`url(#${id})`)}
      </svg>
    )
    return { name, icon, color }
  }

  return [
    symbol('Stack', '#caffe7', '#68eac0', '#119776', (paint) => (
      <g fill={paint}>
        <rect x="19" y="3" width="25" height="20" rx="5" />
        <rect x="11" y="15" width="26" height="20" rx="5" />
        <rect x="3" y="27" width="26" height="18" rx="5" />
      </g>
    )),
    symbol('Bloom', '#ffe5d8', '#ffb094', '#f27767', (paint) => (
      <g fill={paint}>
        {[0, 90, 180, 270].map((angle) => (
          <path transform={`rotate(${angle} 24 24)`} d="M22 23Q1 24 2 11C3-2 24-1 22 23Z" />
        ))}
      </g>
    )),
    symbol('Leaf', '#efffce', '#baf7a2', '#67c384', (paint) => (
      <g fill={paint}>
        <path d="M22 45C1 39 1 22 5 4Q26 10 22 45Z" />
        <path d="M26 45Q22 10 43 4C47 22 47 39 26 45Z" />
      </g>
    )),
    symbol('Sol', '#fff7bd', '#ffce65', '#ef9239', (paint) => (
      <circle cx="24" cy="24" r="21" fill={paint} />
    )),
    symbol('Prism', '#e1dbff', '#bcb4ff', '#8180eb', (paint) => (
      <g>
        <path fill={paint} d="M24 2 44 12V35L24 46 4 35V12Z" />
        <path fill="#fff" opacity=".47" d="M4 12 24 2 44 12 24 23Z" />
        <path fill="#6456dd" opacity=".55" d="M24 23 44 12V35L24 46Z" />
      </g>
    )),
    symbol('Orbit', '#ecfff7', '#78e2c2', '#198578', (paint) => (
      <g fill={paint}>
        <circle cx="24" cy="14" r="11" />
        <circle cx="13" cy="33" r="11" />
        <circle cx="35" cy="33" r="11" />
      </g>
    )),
  ]
}
