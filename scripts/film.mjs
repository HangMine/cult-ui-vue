// Optional regeneration of the original silent loop. Requires a local FFmpeg.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
const width = 720,
  height = 405 + 1,
  fps = 24,
  frames = fps * 5
const bytes = Buffer.alloc(width * height * 3)
const mix = (a, b, p) => a + (b - a) * Math.min(1, Math.max(0, p))
const palette = [
  [29, 36, 75],
  [60, 82, 154],
  [108, 107, 182],
  [212, 139, 154],
  [255, 174, 119],
  [255, 218, 171],
]
function draw(frame) {
  const t = (frame / frames) * Math.PI * 2
  const sx = 0.64 + 0.065 * Math.sin(t),
    sy = 0.41 + 0.04 * Math.cos(t)
  for (let ix = 0; ix < width; ix++) {
    const x = ix / width
    const ridges = [0, 1, 2, 3].map(
      (z) =>
        0.407 +
        z * 0.087 +
        0.115 * Math.sin(x * 5.7 + z * 0.7 + Math.sin(t) * (z + 1) * 0.125) +
        0.04 * Math.cos(x * 21 + z * 3.5 + t) +
        0.008 * Math.sin(51 * x - t),
    )
    for (let iy = 0; iy < height; iy++) {
      const y = iy / height
      const lake = y > 0.74
      const wave = Math.sin(y * 415 + t * 3 + 0.6 * Math.sin(x * 16 + t)) * Math.cos(x * 4 + t) * 0.008
      const v = lake ? 1.48 - y + wave : y
      const sun = Math.hypot((x - sx) * 1.777 + wave * (lake ? 4 : 0), v - sy)
      const phase = Math.min(4.99, Math.max(0, v * 7.1)),
        a = Math.floor(phase)
      const noise = ((Math.imul(ix + iy * width, 1597334677) >>> 20) % 9) - 4
      let depth = -1
      for (let z = 0; z < 4; z++) if (v > ridges[z]) depth = z
      let i = 3 * (iy * width + ix)
      for (let c = 0; c < 3; c++) {
        let value = mix(palette[a][c], palette[a + 1][c], phase - a)
        value = mix(value, 255 - c * 26, Math.max(0.39 * Math.exp(-sun * 5), (0.137 - sun) * width))
        if (depth >= 0)
          value = mix([172, 95, 130][c], [15, 21, 49][c], (depth + 0.7 * (v - ridges[depth])) / 3.1)
        if (lake) value = mix(value, [67, 70, 124][c], 0.22 + 0.18 * (y - 0.74)) + wave * 800
        bytes[i++] = Math.round(Math.max(0, Math.min(255, value + noise * 0.6)))
      }
    }
  }
}
const targets = [
  [
    '-c:v',
    'libx264',
    '-crf',
    '20',
    '-preset',
    'medium',
    '-profile:v',
    'main',
    '-movflags',
    '+faststart',
    'src/assets/twilight.mp4',
  ],
  ['-frames:v', '1', '-q:v', '2', 'src/assets/twilight.jpg'],
]
const encoders = targets.map((options) => {
  const proc = spawn(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-f',
      'rawvideo',
      '-pix_fmt',
      'rgb24',
      '-s',
      width + 'x' + height,
      '-r',
      String(fps),
      '-i',
      '-',
      '-an',
      '-pix_fmt',
      'yuv420p',
      ...options,
    ],
    { windowsHide: true, stdio: ['pipe', 'inherit', 'inherit'] },
  )
  return {
    write: (data) =>
      new Promise((resolve, reject) =>
        proc.stdin.write(data, (err) => (err ? reject(err) : resolve())),
      ),
    end: () => proc.stdin.end(),
    result: once(proc, 'exit'),
  }
})
for (let i = 0; i < frames; i++) {
  draw(i)
  if (i === 0) {
    await encoders[1].write(bytes)
    encoders[1].end()
  }
  await encoders[0].write(bytes)
}
encoders[0].end()
for (const e of encoders) {
  const [code] = await e.result
  if (code) throw Error('FFmpeg exited with ' + code)
}
