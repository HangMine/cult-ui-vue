import { defineComponent } from 'vue'
import { glyph } from './artwork'

// Public names from the component API, with independent decorative artwork.
export function AISDKIcon() {
  return glyph('Pulse', { width: '1em', height: '1em' })
}
export const NextjsIcon = defineComponent(() => () => glyph('Stack', { width: '1em', height: '1em' }), {
  name: 'NextjsIcon',
})
