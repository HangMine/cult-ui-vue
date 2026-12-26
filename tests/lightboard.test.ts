import { describe, expect, it } from 'vitest'
import { buildBoardPattern } from '../src/shared/board-pattern'
import { defaultFont, sevenSegmentFont } from '../src/shared/board-font'
describe('the scrolling LED strip', () => {
  for (const kind of ['default', '7segment'] as const) {
    it(kind + ' keeps all ten numerals distinct with five real rows', () => {
      const digits = Array.from('0123456789', (v) => buildBoardPattern(v, 5, kind))
      expect(new Set(digits.map((d) => d.data.join('/'))).size).toBe(10)
      for (const { data, start } of digits) {
        expect(data).toHaveLength(5)
        expect(data.every((row) => row.length === data[0].length)).toBe(true)
        expect(data.every((row) => row.subarray(0, start).every((n) => !n))).toBe(true)
        expect(data.some((row) => row.subarray(start).includes(3))).toBe(true)
      }
    })
    it(kind + ' fits letters, numbers and punctuation in a single strip', () => {
      const value = 'VUE 3 • 11:54!'
      const text = buildBoardPattern(value, 8, kind)
      const alt = buildBoardPattern(value.toLowerCase().replaceAll(' ', '      '), 8, kind)
      expect(text).toEqual(alt)
      expect(text.data.length).toBe(8)
      expect(text.data[0].length).toBeGreaterThan(70)
      expect(text.data.every((row) => row.slice(-text.start).every((n) => n === 0))).toBe(true)
    })
  }
  it('all defined bitmaps are rectangular and fit the same five-row grid', () => {
    for (const face of [defaultFont, sevenSegmentFont])
      for (const glyph of Object.values(face)) {
        expect(glyph).toHaveLength(5)
        expect(glyph.every((r) => r.length === glyph[0].length)).toBe(true)
      }
  })
  it('a doubled bitmap keeps the original stroke shape', () => {
    const { data, start } = buildBoardPattern('3', 10, '7segment')
    expect(data.map((r) => Array.from(r.slice(start, start + 6)).join(''))).toEqual([
      '333333',
      '333333',
      '000033',
      '000033',
      '333333',
      '333333',
      '000033',
      '000033',
      '333333',
      '333333',
    ])
  })
  it('a blank message leaves an editable strip', () => {
    const { data, start } = buildBoardPattern('', 5, '7segment')
    expect(start).toBeGreaterThan(0)
    expect(data.every((r) => r.length === 2 * start && r.every((value) => value === 0))).toBe(true)
  })
  it('server calls and denied pixel reads use a visible replacement', () => {
    const source = {
      createElement: () => ({
        getContext: () => ({
          measureText: () => ({ width: 16 }),
          clearRect() {},
          fillText() {},
          getImageData() {
            throw Error('not readable')
          },
        }),
      }),
    } as unknown as Document
    expect(buildBoardPattern('你', 16, 'default')).toEqual(buildBoardPattern('?', 16, 'default'))
    expect(buildBoardPattern('好', 16, 'default', source)).toEqual(
      buildBoardPattern('?', 16, 'default'),
    )
  })
  it('keeps compact gaps inside mixed messages without losing the marquee pause', () => {
    const columns = (text: string) => buildBoardPattern(text, 16, 'default').data[0].length
    expect(columns('你 VUE') - columns('你VUE')).toBe(6)
    expect(columns('你   VUE')).toBe(columns('你 VUE'))
    expect(columns('A B') - columns('AB')).toBe(45)
    expect(buildBoardPattern('你 VUE', 16, 'default').start).toBe(45)
  })
  it('different instances do not share editable cells', () => {
    const first = buildBoardPattern('HI', 8, 'default')
    const next = buildBoardPattern('HI', 8, 'default')
    first.data[0][0] = 2
    expect(next.data[0][0]).toBe(0)
  })
})
