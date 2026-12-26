var e=`import { h, defineComponent } from 'vue'
import { part } from '../shared/primitive'
export const SpeechBubbleRoot = part('SpeechBubbleRoot', 'div', 'cu-speech-root')
export const SpeechBubbleBody = part('SpeechBubbleBody', 'div', 'cu-speech-body')
export const SpeechBubbleText = part('SpeechBubbleText', 'h1', 'cu-speech-text')
export const SpeechBubbleCursor = part('SpeechBubbleCursor', 'span', 'cu-speech-cursor', {
  'aria-hidden': true,
})
export const SpeechBubbleTail = defineComponent({
  name: 'SpeechBubbleTail',
  setup: () => () =>
    h(
      'svg',
      { class: 'cu-speech-tail', 'aria-hidden': true, viewBox: '0 0 53 45', width: 53, height: 45 },
      [
        h('path', {
          fill: 'currentColor',
          d: 'M44 0H0V0C0 24.8528 20.1472 45 45 45H53V45C47.1396 36.535 44 26.4842 44 16.1886V0Z',
        }),
      ],
    ),
})
export const SpeechBubble = defineComponent({
  name: 'SpeechBubble',
  props: { showCursor: { type: Boolean, default: true } },
  setup(p, { slots }) {
    return () =>
      h(SpeechBubbleRoot, null, {
        default: () =>
          h(SpeechBubbleBody, null, {
            default: () => [
              h(SpeechBubbleTail),
              h(SpeechBubbleText, null, slots),
              p.showCursor ? h(SpeechBubbleCursor) : null,
            ],
          }),
      })
  },
})
`;export{e as default};