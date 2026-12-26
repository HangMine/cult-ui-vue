<script setup lang="ts">
// A 20 × 12 LED interpretation of the same ribbon as the two shader demos.
const rows = [
  '...............mmmmm',
  '..............mmmmmt',
  '.............mmmmitt',
  '............mmmmi.tt',
  '..mmm......mmmmi....',
  '.mmmmm....mmmmi.....',
  'timmmmi..mmmmi......',
  '.ttimmimmmmmi.......',
  '...timmmmmit........',
  '....timmitt.........',
  '.....tiitt..........',
  '......tt............',
]
const palette = { m: 'var(--mint)', i: 'currentColor', t: '#068564' }
const cells = rows.flatMap((line, row) =>
  Array.from(line).flatMap((key, col) => {
    if (key === '.') return []
    return [{ x: col * 4, y: row * 4, i: row + col, color: palette[key as keyof typeof palette] }]
  }),
)
</script>
<template>
  <svg class="lab-brand-icon" viewBox="0 0 80 48" fill="none" aria-hidden="true">
    <rect
      v-for="(cell, i) in cells"
      :key="i"
      :x="cell.x"
      :y="cell.y"
      width="3.65"
      height="3.65"
      rx=".45"
      :fill="cell.color"
      :style="{ '--d': cell.i * 25 + 'ms' }"
    />
  </svg>
</template>
