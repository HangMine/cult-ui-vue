// Deterministic, local landscapes for default carousel slides.
export const landscapes = [
  '#5970e3',
  '#3d9d89',
  '#e36e55',
  '#a471bf',
  '#2a728d',
  '#e3ae49',
  '#627c7c',
  '#c4537f',
].map((base, i) => {
  const light = [
    '#ffddd0',
    '#94d5ef',
    '#ffecba',
    '#e5cdff',
    '#e19ed6',
    '#f4efb7',
    '#dbffd1',
    '#f4c9ba',
  ][i]
  const sky = `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${base}"/><stop offset=".75" stop-color="${light}"/></linearGradient></defs><rect width="640" height="420" fill="url(#sky)"/>`
  const sun = `<circle cx="${155 + ((i * 197) % 340)}" cy="${119 + Math.cos(i) * 40}" r="${56 + i * 3}" fill="#fff9cf"/>`
  const hills = Array.from({ length: 4 }, (_, n) => {
    const top = 203 + 46 * n
    const points = Array.from({ length: 14 }, (_, x) =>
      [x * 52, Math.round(top + 43 * Math.sin(i + n * 2 + x * 0.54) + 9 * Math.sin(x * 7 + i))].join(
        ',',
      ),
    ).join(' ')
    return `<path fill="${n === 0 ? base : '#101936'}" opacity="${0.26 + n * 0.17}" d="M0,420 L${points} V420Z"/>`
  }).join('')
  return (
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">${sky}${sun}${hills}</svg>`,
    )
  )
})
