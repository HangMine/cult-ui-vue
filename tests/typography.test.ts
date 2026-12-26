import { expect, it } from 'vitest'
import { splitGraphemes } from '../src/shared/text'
import { splitPhrases } from '../src/shared/pixel'
it('preserves joined emoji, diacritics and Han characters as whole glyphs', () => {
  expect(splitGraphemes('茶e\u0301👨‍👩‍👦👍🏽')).toEqual(['茶', 'e\u0301', '👨‍👩‍👦', '👍🏽'])
})
it('uses literal phrases, longest first, without changing casing', () => {
  expect(splitPhrases('Vue 3 / vue / [a-z] *', ['Vue', 'Vue 3', '[a-z]', '*', ''])).toEqual([
    '',
    'Vue 3',
    ' / vue / ',
    '[a-z]',
    ' ',
    '*',
    '',
  ])
})
