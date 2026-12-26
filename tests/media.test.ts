import { it, expect } from 'vitest'
import { youtubeId, isVimeoUrl } from '../src/shared/video'
it('recognizes YouTube entry points, rejecting invalid hosts and parameters', () => {
  const id = 'Test_Clip-1'
  for (const sample of [
    id,
    'youtu.be/' + id + '?t=19',
    'https://www.youtube.com/watch?list=abc&v=' + id,
    'https://m.youtube.com/shorts/' + id,
    'https://www.youtube-nocookie.com/embed/' + id,
  ])
    expect(youtubeId(sample)).toBe(id)
  for (const sample of [
    'https://example.org/?v=' + id,
    'not-an-id',
    'https://youtube.com.example.org/watch?v=' + id,
  ])
    expect(youtubeId(sample)).toBe('')
  expect(isVimeoUrl('https://player.vimeo.com/video/123')).toBe(true)
  expect(isVimeoUrl('https://example.org/vimeo.com')).toBe(false)
})
